# supporto.carlhost.com

Guida interna per chi gestisce i ticket CarlHost: per ogni tipo di ticket dice che priorità dare, cosa fare passo per passo, cosa rispondere (risposte modello in inglese e italiano, da copiare con un tocco) e cosa evitare, con un esempio preso dai ticket reali.

È un sito statico senza build, con la stessa struttura di commerciale.carlhost.com (guida vendita).

## File

- `index.html`, `assets/app.css`, `assets/app.js`: la guida a domande (navigazione `#/id/id`, ricerca con `/`, tasti 1–9, Backspace per tornare indietro).
- `assets/guide.en.js`: testi in inglese (solo le parole; il resto viene da `guide.js`, unito per id). Pulsante EN/IT in alto, scelta salvata nel browser.
- `assets/guide.js`: **tutti i testi** in italiano: casi, procedure, risposte modello, priorità, regole d'oro, regole su rimborsi e SLA. Per cambiare la guida basta modificare questo file.
- `assets/stats.js`: numeri reali dei ticket (solo conteggi e tempi di risposta). Lo genera `tools/whmcs_stats.py`, non va modificato a mano.
- `assets/theme.js`: tema chiaro/scuro (come in commerciale).
- `_headers`: intestazioni di sicurezza per Cloudflare Pages (CSP senza domini esterni, `noindex`).
- `robots.txt`: blocca i motori di ricerca.

## Prova in locale

```bash
python -m http.server 8788
```

Poi apri http://127.0.0.1:8788/

## Aggiornare i numeri dai ticket WHMCS

`tools/whmcs_stats.py` legge i ticket con l'API di WHMCS (solo lettura: `GetTickets` e `GetTicket`) e riscrive `assets/stats.js`. In quel file finiscono solo numeri aggregati: niente nomi, email, IP, oggetti o messaggi dei clienti.

1. Copia `.env.example` in `.env` e inserisci `WHMCS_URL`, `WHMCS_IDENTIFIER` e `WHMCS_SECRET` (oppure impostale come variabili d'ambiente). `.env` è escluso da git: le credenziali non vanno mai nella repository.
2. L'IP del computer che lancia lo script deve essere tra quelli autorizzati per l'API in WHMCS (Configurazione › Impostazioni generali › Sicurezza › IP autorizzati per l'API). Se manca, WHMCS risponde `Invalid IP`.
3. Lancia:

```bash
python tools/whmcs_stats.py            # aggiorna assets/stats.js
python tools/whmcs_stats.py --cases    # stampa anche gli oggetti dei ticket (anonimizzati) per categoria, solo a schermo
```

Le categorie si riconoscono da parole chiave nell'oggetto e nel primo messaggio (`CATEGORIES` nello script). Se aggiungi un caso alla guida, aggiungi anche la categoria lì e usa lo stesso id in `cat` nella domanda iniziale di `assets/guide.js`.

Gli esempi "Dai ticket reali" in `guide.js` sono scritti a mano e anonimizzati. Non copiare mai nella guida nomi, email, IP o testi completi dei clienti.

## Sito pubblicato adesso

GitHub Pages pubblica il branch `main` (cartella principale) su https://carl-opensource.github.io/supporto/ a ogni push. I percorsi di CSS, JS e font sono relativi, così il sito funziona sia in una sottocartella sia su un dominio proprio. `.nojekyll` fa servire i file così come sono. GitHub Pages ignora `_headers`.

## Deploy su supporto.carlhost.com

La guida contiene procedure interne: va pubblicata **solo dietro accesso protetto**.

### 1. Pubblicare su Cloudflare Pages

Con l'account Cloudflare che gestisce `carlhost.com`:

```bash
npx wrangler login
npx wrangler pages project create carlhost-supporto --production-branch main
npx wrangler pages deploy . --project-name carlhost-supporto --branch main
```

Il comando carica la cartella così com'è (non serve build). Ai deploy successivi basta l'ultimo comando.

In alternativa, da Cloudflare › Workers & Pages › Create › Pages › Connect to Git: scegli questa repository, framework **None**, build command vuoto, output directory `/`. Ogni push su `main` pubblica da solo.

Il file `.env`, la cartella `tools/` e `README.md` non servono al sito; con la connessione Git vengono pubblicati ma non contengono segreti. Se preferisci non pubblicarli, usa il deploy con wrangler da una copia con solo `index.html`, `assets/`, `_headers`, `robots.txt`, `favicon.svg` e `apple-touch-icon.png`.

### 2. Collegare il dominio

Cloudflare › Pages › `carlhost-supporto` › Custom domains › Set up a domain › `supporto.carlhost.com`. Cloudflare crea da solo il record DNS (CNAME verso `carlhost-supporto.pages.dev`).

### 3. Proteggere l'accesso (obbligatorio)

Cloudflare › Zero Trust › Access › Applications › Add an application › Self-hosted:

- Application domain: `supporto.carlhost.com` (e anche `carlhost-supporto.pages.dev`, altrimenti il sito resta aperto da quell'indirizzo).
- Policy: Allow, con le email dello staff (o il dominio `@carlhost.com`), accesso con codice via email o con il login che usate già.

Se commerciale.carlhost.com è già protetto con Access, puoi aggiungere `supporto.carlhost.com` alla stessa applicazione o alla stessa policy.

### 4. Controllo dopo il deploy

- https://supporto.carlhost.com chiede il login di Access e poi mostra la guida.
- Le intestazioni di `_headers` sono attive (in DevTools › Network la risposta ha `Content-Security-Policy` e `X-Robots-Tag: noindex, nofollow`).
- La console del browser non mostra errori.

## Modificare la guida

- Ogni nodo in `assets/guide.js` ha un id; `to` punta al nodo successivo. I tipi sono `question` (domanda con risposte) e `tips` (procedura).
- `[testo]` nelle frasi è una parte da completare e viene evidenziata.
- Ogni risposta modello ha `en` e `it`; la firma (`signature`) viene aggiunta quando si copia.
- Le regole su rimborsi e SLA (`policy`) vanno tenute allineate con Termini e SLA pubblicati su carlhost.com.
