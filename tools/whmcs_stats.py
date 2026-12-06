"""Legge i ticket reali da WHMCS e scrive assets/stats.js con numeri aggregati per la guida.

Uso:
    python tools/whmcs_stats.py              # legge WHMCS e aggiorna assets/stats.js
    python tools/whmcs_stats.py --cases      # stampa anche oggetti anonimizzati per categoria (solo a schermo)

Credenziali: variabili d'ambiente WHMCS_URL, WHMCS_IDENTIFIER, WHMCS_SECRET, oppure un file .env nella
cartella principale della repo (escluso da git, vedi .env.example). Lo script non le stampa mai.
L'IP del computer che lo lancia deve essere autorizzato per l'API in WHMCS (Setup > General Settings > Security).

Solo lettura: usa GetTickets e GetTicket. In assets/stats.js finiscono solo numeri (conteggi, tempi di
risposta): niente nomi, email, IP, oggetti o messaggi dei clienti.
"""

from __future__ import annotations

import argparse
import html
import json
import os
import re
import statistics
import sys
import urllib.parse
import urllib.request
from collections import Counter
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "stats.js"

# Categoria della guida -> parole nell'oggetto o nel primo messaggio. La prima che corrisponde vince.
CATEGORIES: list[tuple[str, str]] = [
    ("abuso", r"\babuse\b|phishing|spam report|malware|dmca|copyright"),
    ("compenso", r"compensation|compensazione|risarcimento|补偿|\bsla\b"),
    ("promo", r"^\W*les\b|\bles\b|lowendspirit|lowendtalk|discount code|codice sconto|promo"),
    ("ddos", r"ddos|flowproxy|attack|attacco"),
    ("promo", r"(add|upgrade|double).*(\bram\b|ssd|core|cpu)|(\bram\b|ssd|core|cpu).*(free|upgrade)"),
    ("rimborso", r"refund|rimborso|cancel|chargeback|withdraw|drainage"),
    ("attivazione", r"activat|provision|deploy|no vps|install|setup request|consegna|没有机器|gi[aà] pagata"),
    ("pagamenti", r"invoice|unpaid|payment|paypal|crypto|usdt|bank|bonifico|price|prezzo|renewal|alipay|overcharge|charge|扣款|付了款"),
    ("offline", r"offline|boot|turn on|power(ed)? on|shut ?down|si spegne|inaccessible|unreachable|unavailable|is gone|stopped|\bdown\b|fails? to start|maintenance|disconnect|\bconnect\b|开机|problem with vps|proplem with vps|host problem|my server\s*$"),
    ("lento", r"i/o|disk|hdd|vdb|slow|performance|lento|rcu|xfs|iops"),
    ("prevendita", r"pre-?sales|due diligence|\btest\b|trial|question|addendum|before (buying|ordering)|switch to another host"),
    ("rete", r"ipv6|ipv4|\bip\b|dns|rdns|ptr|firewall|\bport\b|bandwidth|traffic|network|routing|looking glass|ssh host key"),
    ("account", r"card|payment method|email|verification|contact|account|password|dati personali|codice fiscale"),
]


def load_env() -> None:
    env = ROOT / ".env"
    if not env.exists():
        return
    for line in env.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


def api(action: str, **params: object) -> dict:
    url = os.environ.get("WHMCS_URL", "").rstrip("/")
    ident, secret = os.environ.get("WHMCS_IDENTIFIER", ""), os.environ.get("WHMCS_SECRET", "")
    if not (url and ident and secret):
        sys.exit("Mancano WHMCS_URL, WHMCS_IDENTIFIER o WHMCS_SECRET (variabili d'ambiente o .env).")
    if not url.endswith("/includes/api.php"):
        url += "/includes/api.php"
    body = urllib.parse.urlencode({"action": action, "identifier": ident, "secret": secret,
                                   "responsetype": "json", **params}).encode()
    req = urllib.request.Request(url, data=body, headers={"User-Agent": "carlhost-supporto/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        out = json.loads(r.read().decode("utf-8"))
    if out.get("result") != "success":
        msg = str(out.get("message", ""))[:200]
        hint = " L'IP di questo computer va autorizzato per l'API in WHMCS." if "ip" in msg.lower() else ""
        sys.exit(f"WHMCS ha rifiutato la richiesta: {msg}.{hint}")
    return out


def rows(container: object, key: str) -> list[dict]:
    items = container.get(key) if isinstance(container, dict) else None
    if isinstance(items, dict):
        items = [items]
    return [i for i in (items or []) if isinstance(i, dict)]


def fetch() -> list[dict]:
    tickets, start = [], 0
    while True:
        r = api("GetTickets", limitstart=start, limitnum=100, ignore_dept_assignments="true")
        page = rows(r.get("tickets"), "ticket")
        tickets += page
        start += len(page)
        if not page or start >= int(r.get("totalresults", 0)):
            break
    return [api("GetTicket", ticketid=t["id"]) for t in tickets]


def category(t: dict) -> str:
    replies = rows(t.get("replies"), "reply")
    first = next((r.get("message", "") for r in replies if not r.get("admin")), "")
    subject = html.unescape(t.get("subject", "")).lower()
    text = subject + " " + html.unescape(first[:400]).lower()
    for cat, rx in CATEGORIES:
        if re.search(rx, subject):
            return cat
    for cat, rx in CATEGORIES:
        if re.search(rx, text):
            return cat
    return "altro"


def parse(s: str) -> datetime:
    return datetime.strptime(s, "%Y-%m-%d %H:%M:%S")


def anonymize(s: str) -> str:
    s = re.sub(r"\S+@\S+", "[email]", s)
    s = re.sub(r"\b\d{1,3}(\.\d{1,3}){3}\b", "[ip]", s)
    return re.sub(r"\b\d{3,}\b", "#", s)


def build(tickets: list[dict]) -> dict:
    cats, depts, prios = Counter(), Counter(), Counter()
    frt: list[float] = []
    high_not_urgent = 0
    for t in tickets:
        c = category(t)
        cats[c] += 1
        depts[re.sub(r"&amp;", "&", t.get("deptname", ""))] += 1
        prios[t.get("priority", "")] += 1
        if t.get("priority") == "High" and c in ("promo", "compenso", "account", "prevendita"):
            high_not_urgent += 1
        staff = [r for r in rows(t.get("replies"), "reply") if r.get("admin") and r.get("admin") != "System"]
        if staff:
            frt.append((parse(staff[0]["date"]) - parse(t["date"])).total_seconds() / 60)
    dates = sorted(t["date"] for t in tickets)
    frt.sort()
    return {
        "generated": datetime.now().strftime("%d/%m/%Y %H:%M"),
        "from": parse(dates[0]).strftime("%d/%m/%Y") if dates else "",
        "to": parse(dates[-1]).strftime("%d/%m/%Y %H:%M") if dates else "",
        "total": len(tickets),
        "firstReplyMedianMin": round(statistics.median(frt)) if frt else None,
        "firstReplyP90Hours": round(frt[int(len(frt) * 0.9)] / 60, 1) if frt else None,
        "highNotUrgent": high_not_urgent,
        "highTotal": prios.get("High", 0),
        "categories": dict(cats.most_common()),
        "departments": dict(depts.most_common()),
        "priorities": dict(prios.most_common()),
    }


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--cases", action="store_true", help="stampa oggetti anonimizzati per categoria")
    ap.add_argument("--from-json", help="usa un export già scaricato invece di chiamare WHMCS")
    args = ap.parse_args()
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")  # Windows console: subjects in any language
    if args.from_json:
        tickets = json.loads(Path(args.from_json).read_text(encoding="utf-8"))
    else:
        load_env()
        tickets = fetch()
    stats = build(tickets)
    OUT.write_text("/* Generato da tools/whmcs_stats.py: solo numeri aggregati, nessun dato dei clienti. */\n"
                   "window.STATS = " + json.dumps(stats, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print(f"{stats['total']} ticket dal {stats['from']} al {stats['to']} -> {OUT.relative_to(ROOT)}")
    print("Categorie:", stats["categories"])
    if args.cases:
        by: dict[str, list[str]] = {}
        for t in tickets:
            by.setdefault(category(t), []).append(anonymize(html.unescape(t.get("subject", "")))[:90])
        for c, subjects in by.items():
            print(f"\n== {c} ({len(subjects)})")
            for s in subjects[:60 if c == "altro" else 12]:
                print("  -", s)


if __name__ == "__main__":
    main()
