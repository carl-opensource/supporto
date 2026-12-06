/*
  CarlHost: guida per chi gestisce i ticket.
  Tutto il contenuto della pagina è qui: domande, procedure, risposte modello e priorità.
  Per modificarlo basta cambiare i testi. Ogni nodo ha un id; "to" indica il nodo successivo.

  Tipi di nodo:
    question: una domanda con le risposte possibili (options). "cat" collega la risposta
              a una categoria delle statistiche (assets/stats.js) per mostrare quanti ticket reali ci sono.
    tips:     cosa fare in quella situazione:
                prio   = priorità (urgente, alta, normale, bassa: vedi "priorities")
                dept   = reparto WHMCS giusto per il ticket
                steps  = procedura, in ordine
                say    = risposte modello { en, it } (i clienti scrivono quasi sempre in inglese)
                avoid  = da evitare
                case   = caso reale dai ticket, anonimizzato { fact, lesson }
                next   = dove andare dopo
  Nei testi, [così] è un pezzo da completare: viene evidenziato.
  I casi reali vengono dai ticket WHMCS dal 14/11 al 06/12/2026, senza nomi, email o IP dei clienti.
*/
window.GUIDE = {
  start: 'start',

  // Firma usata nelle risposte modello.
  signature: { en: '[Your name]\nCarlHost Support', it: '[Il tuo nome]\nSupporto CarlHost' },

  // Priorità: "first" = entro quando dare la PRIMA risposta (anche solo "stiamo controllando").
  // La priorità scelta dal cliente in WHMCS non conta: decidi tu in base al contenuto.
  priorities: [
    { id: 'urgente', label: 'Urgente', first: '30 min', when: 'Servizio offline o che non si avvia, attacco DDoS in corso, rischio di perdere dati, abuso urgente. Anche di notte e nel weekend.' },
    { id: 'alta', label: 'Alta', first: '2 ore', when: 'Ha pagato ma il servizio non è attivo, prestazioni molto degradate, filtro che blocca traffico legittimo, pagamento doppio.' },
    { id: 'normale', label: 'Normale', first: '8 ore', when: 'Rimborsi, compensi SLA, upgrade promozionali, fatture, domande prima dell\'acquisto.' },
    { id: 'bassa', label: 'Bassa', first: '24 ore', when: 'Modifiche all\'account, cambio email, domande generali.' },
  ],

  // Regole d'oro: sempre visibili in fondo alla pagina iniziale e nel pannello "Priorità e regole".
  rules: [
    'Prima risposta entro i tempi della priorità, anche solo per dire che stai controllando e quando torni.',
    'Ogni risposta dice tre cose: cosa hai visto, cosa hai fatto, cosa succede adesso. Mai solo "Done" o "fixed".',
    'Tono calmo e gentile sempre, anche con chi attacca. Mai frasi come "any further waste of time will not receive a response".',
    'Quando dici di no, cita la regola (Termini o SLA, con il numero del punto) e di\' cosa il cliente può avere.',
    'Prima di toccare pagamenti, account o servizi, verifica che chi scrive sia il titolare dell\'account.',
    'Non promettere rimborsi, date o compensi che non puoi decidere tu: chiedi al titolare e di\' al cliente quando avrà risposta.',
    'Rispondi nella lingua del cliente se la conosci; altrimenti in inglese semplice.',
    'Chiudi il ticket solo quando il problema è risolto o dopo 3 giorni senza risposta del cliente.',
  ],

  // Regole commerciali da sapere a memoria (dai Termini e dallo SLA pubblicati su carlhost.com).
  policy: [
    { h: 'Rimborsi (Termini §13)', items: [
      'Entro 24 ore dal pagamento: rimborso con lo stesso metodo di pagamento, quando possibile.',
      'Consumatore UE entro 14 giorni dall\'ordine (recesso, Termini §12): rimborso di quanto pagato meno i giorni già usati.',
      'Dopo 24 ore (e fuori dal recesso): niente rimborso, né del credito né dei periodi pagati.',
      'Se siamo NOI a chiudere un servizio: la parte non usata va come credito sull\'account. Va sempre data.',
      'Credito promozionale e crediti SLA non si rimborsano in denaro.',
    ] },
    { h: 'SLA (sla.html)', items: [
      'Uptime garantito 99,9 % al mese per servizio.',
      'Sotto 99,9 %: credito del 10 % del canone; sotto 99 %: 25 %; sotto 95 %: 50 % (massimo 50 % al mese).',
      'Il cliente chiede il credito entro 14 giorni dalla fine del mese, con ID servizio e orario del disservizio.',
      'Rispondiamo entro 5 giorni lavorativi, dopo aver controllato il monitoraggio.',
      'Non coperta: manutenzione annunciata almeno 48 ore prima, problemi del cliente, sospensioni per insoluti o abusi.',
    ] },
    { h: 'Pagamenti e attivazione', items: [
      'Metodi: carta, PayPal, bonifico SEPA, crypto tramite NOWPayments.',
      'I pagamenti caricano il credito; il bonifico arriva quando lo riceviamo, la crypto quando la rete conferma.',
      'Una VPS è pronta dopo che il cliente completa la configurazione nell\'area clienti.',
      'Possiamo chiedere conferma di identità o dati di fatturazione prima di attivare un ordine insolito.',
    ] },
    { h: 'In corso adesso (aggiornato al 06/12/2026)', items: [
      'Tutti i servizi su HDD (VPS Storage) chiudono il 2 gennaio 2027. Annunciato via email il 6 dicembre.',
      'Non c\'è un altro nodo HDD: niente migrazioni né sostituzioni del volume. Fino al 2 gennaio il servizio funziona e i dati non vengono toccati; dopo sono cancellati e non recuperabili.',
      'Chi rinnova il 2 gennaio semplicemente non rinnova: nessun altro addebito. I giorni pagati dopo il 2 gennaio vanno come credito sull\'account. Rimborsi in denaro: no, lo ha deciso il titolare.',
      'Nodo HDD2: era sovraccarico (RAM piena, dischi al limite). Upgrade RAM fatto il 5 dicembre sera; cache NVMe provata e tolta il 6 dicembre mattina; incidente storage il 6 dicembre 7:30–9:30.',
      'Disservizi e manutenzioni sono su status.carlhost.com: guardala prima di rispondere e mettila nella risposta.',
    ] },
  ],

  nodes: {
    /* ---------------------------------------------------------------- inizio */
    start: {
      type: 'question', kicker: 'Nuovo ticket', title: 'Che ticket hai davanti?',
      text: 'Leggi tutto il messaggio, poi scegli il caso più vicino. Il reparto e la priorità scelti dal cliente spesso sono sbagliati: decidi tu.',
      options: [
        { to: 'offline', cat: 'offline', label: 'Server offline o non parte', hint: 'Non raggiungibile, boot fallito, spento', tone: 'no', icon: 'power' },
        { to: 'ddos', cat: 'ddos', label: 'DDoS o filtro', hint: 'Attacco in corso, filtro che blocca il sito', tone: 'no', icon: 'shield' },
        { to: 'lento', cat: 'lento', label: 'Lento o disco', hint: 'I/O, HDD, prestazioni, errori del kernel', tone: 'maybe', icon: 'bolt' },
        { to: 'rete', cat: 'rete', label: 'Rete, IP e firewall', hint: 'IPv6, IP dedicato, DNS, traffico', tone: 'neutral', icon: 'globe' },
        { to: 'attivazione', cat: 'attivazione', label: 'Ha pagato, non è attivo', hint: 'Servizio non consegnato', tone: 'maybe', icon: 'clock' },
        { to: 'pagamenti', cat: 'pagamenti', label: 'Pagamenti e fatture', hint: 'Crypto, PayPal, bonifico, prezzo', tone: 'neutral', icon: 'card' },
        { to: 'rimborso', cat: 'rimborso', label: 'Rimborso o disdetta', hint: 'Vuole indietro i soldi', tone: 'neutral', icon: 'euro' },
        { to: 'promo', cat: 'promo', label: 'Upgrade LES e codici', hint: 'RAM, SSD o core gratis, codice dimenticato', tone: 'yes', icon: 'star' },
        { to: 'compenso', cat: 'compenso', label: 'Compenso o SLA', hint: 'Giorni gratis per manutenzione o disservizio', tone: 'yes', icon: 'gift' },
        { to: 'account', cat: 'account', label: 'Account e dati', hint: 'Carta, email, verifica, contatti', tone: 'neutral', icon: 'user' },
        { to: 'prevendita', cat: 'prevendita', label: 'Prima dell\'acquisto', hint: 'Domande, prove, affidabilità', tone: 'yes', icon: 'chat' },
        { to: 'abuso', cat: 'abuso', label: 'Segnalazione di abuso', hint: 'Spam, phishing, malware, autorità', tone: 'no', icon: 'flag' },
        { to: 'difficile', label: 'Cliente arrabbiato', hint: 'Minacce, chargeback, recensioni', tone: 'maybe', icon: 'alert' },
      ],
    },

    /* ---------------------------------------------------------------- come si scrive */
    scrivere: {
      type: 'tips', kicker: 'Metodo', title: 'Come si scrive una buona risposta',
      text: 'I clienti giudicano CarlHost da quello che scrivi. Una risposta breve va bene, una risposta vuota no.',
      steps: [
        'Saluta e, se serve, ringrazia per i dettagli che ha mandato.',
        'Di\' cosa hai visto o verificato ("Il nodo dove si trova la tua VPS ha avuto un problema al disco dalle 7:30 alle 9:30").',
        'Di\' cosa hai fatto ("Abbiamo riavviato la VPS e ora risponde").',
        'Di\' cosa succede adesso e cosa deve fare lui, se deve fare qualcosa ("Riavvia la VPS dal pannello e dimmi se vedi ancora l\'errore").',
        'Se non hai ancora la soluzione, di\' quando torni a scrivere, con un orario, e rispettalo.',
        'Firma con il tuo nome e "CarlHost Support". Niente titoli lunghi.',
        'Rileggi: tono, lingua, nessun dato di altri clienti, nessuna promessa che non puoi mantenere.',
      ],
      say: [
        { en: 'Hello [name],\n\nthank you for the details. [What you checked and what you found].\n\n[What you did]. [What happens now / what the customer should do].\n\nLet me know if you still see the problem.', it: 'Ciao [nome],\n\ngrazie per i dettagli. [Cosa hai controllato e cosa hai trovato].\n\n[Cosa hai fatto]. [Cosa succede adesso / cosa deve fare il cliente].\n\nFammi sapere se vedi ancora il problema.' },
        { en: 'Hello [name],\n\nwe are checking this now. I will update you by [time, timezone].', it: 'Ciao [nome],\n\nstiamo controllando adesso. Ti aggiorno entro le [ora].' },
      ],
      avoid: [
        'Rispondere solo "Done", "fixed" o "Hello," con la firma: il cliente non sa cosa è successo e riapre il ticket.',
        'Scrivere "during today" senza un orario: se poi non rispondi, la fiducia cala.',
        'Copiare e incollare la firma lunga con i titoli: basta nome e CarlHost Support.',
        'Rispondere in fretta senza leggere tutto: molti clienti mandano test e domande precise, rispondi a ognuna.',
      ],
      case: { fact: 'In un ticket su errori XFS e blocchi della CPU la prima risposta è stata "we have no problem in that node". Il cliente ha insistito; la seconda risposta spiegava l\'incidente al disco della mattina, cosa era stato controllato e cosa fare. Il cliente si è calmato.', lesson: 'Una risposta completa al primo giro costa cinque minuti e risparmia tre messaggi.' },
      next: [{ to: 'start', label: 'Torna ai casi' }, { to: 'chiudere', label: 'Quando chiudere un ticket' }],
    },

    chiudere: {
      type: 'tips', kicker: 'Metodo', title: 'Reparti, priorità e chiusura',
      text: 'Un ticket in ordine aiuta chi lo riprende dopo di te.',
      steps: [
        'Sposta il ticket nel reparto giusto: rimborsi e pagamenti in [Invoice & Account], problemi tecnici in [Technical Support], compensi in [SLA REQUEST], abusi in [AntiDDoS & Abuse].',
        'Cambia la priorità secondo la tabella "Priorità e regole", non secondo quella scelta dal cliente.',
        'Collega il servizio giusto al ticket (campo servizio), così lo storico resta sul servizio.',
        'Se il cliente apre più ticket per lo stesso problema, uniscili (Merge) e rispondi una volta sola.',
        'Scrivi una nota interna quando fai qualcosa che non si vede dalla risposta (es. "aggiunti 3 giorni alla scadenza").',
        'Chiudi quando il cliente conferma o dopo 3 giorni senza risposta. Se riapre, riparti dalla nota interna.',
      ],
      avoid: [
        'Chiudere subito dopo un "no" a un rimborso: il cliente riapre con un ticket più lungo e più arrabbiato.',
        'Lasciare in WHMCS due priorità con lo stesso significato (es. "Low" e "Bassa"): tienine una sola.',
      ],
      case: { fact: 'Nei ticket reali circa un ticket High su quattro era una richiesta di upgrade, di compenso o sull\'account; diversi rimborsi erano in Technical Support.', lesson: 'Riordinare reparto e priorità fa vedere subito cosa è davvero urgente.' },
      next: [{ to: 'start', label: 'Torna ai casi' }],
    },

    /* ---------------------------------------------------------------- offline */
    offline: {
      type: 'tips', kicker: 'Tecnico · urgente', title: 'Server offline o non si avvia',
      text: 'È il caso più importante: ogni minuto conta. Prima risposta subito, poi il controllo.',
      prio: 'urgente', dept: 'Technical Support',
      steps: [
        'Rispondi subito: "stiamo controllando, ti aggiorno entro [ora]".',
        'Controlla che il servizio non sia sospeso (fattura non pagata, abuso): se lo è, passa al caso giusto.',
        'Guarda status.carlhost.com e gli annunci: c\'è una manutenzione o un incidente sul nodo? Se sì, rispondi con il link e un orario, non solo con il link.',
        'Apri il servizio nel pannello di virtualizzazione: stato, ultimi task (es. "Boot" fallito dopo pochi secondi), uso del disco.',
        'Prova ad avviarlo tu. Se il task fallisce ancora, controlla il nodo (storage, RAM libera, log) o chiama chi gestisce i server.',
        'Quando torna online, scrivi la causa in una frase e cosa abbiamo fatto. Se è colpa nostra, ricorda che può chiedere il credito SLA.',
        'Se dentro la VPS ci sono errori del file system, suggerisci di controllare il disco (fsck/xfs_repair) e di fare un backup.',
      ],
      say: [
        { en: 'Hello [name],\n\nthank you for reporting this. We are checking your server now and I will update you by [time].', it: 'Ciao [nome],\n\ngrazie per la segnalazione. Stiamo controllando il tuo server adesso e ti aggiorno entro le [ora].' },
        { en: 'Hello [name],\n\nyour VPS is online again. The cause was [short cause, e.g. a storage problem on the host node during maintenance]; we [what we did].\n\nPlease check that your services are running. If you see file system errors, run a disk check and make sure you have a recent backup.', it: 'Ciao [nome],\n\nla tua VPS è di nuovo online. La causa era [causa in breve, es. un problema allo storage del nodo durante la manutenzione]; abbiamo [cosa abbiamo fatto].\n\nControlla che i tuoi servizi siano partiti. Se vedi errori del file system, fai un controllo del disco e verifica di avere un backup recente.' },
        { en: 'Hello [name],\n\nthe server is still in maintenance on the host node. It is not something you can fix from your side: please do not reinstall it. We will write here as soon as it is back, expected by [time].', it: 'Ciao [nome],\n\nil server è ancora in manutenzione sul nodo. Non è un problema che puoi risolvere tu: non reinstallarlo. Ti scriviamo qui appena torna, previsto entro le [ora].' },
      ],
      avoid: [
        'Dire "VPS online!" senza la causa: il cliente vuole sapere se succederà di nuovo.',
        'Lasciare che il cliente reinstalli il sistema durante una manutenzione: perde i dati per niente.',
        'Rispondere "we have no problem in that node" prima di aver controllato davvero.',
      ],
      case: { fact: '5–6 dicembre 2026: la manutenzione del nodo HDD2 è stata chiusa la sera del 5 con "All VPS are back online", ma diverse VPS restavano spente o fallivano il "Boot" in 5–6 secondi. Una decina di ticket in poche ore; alcuni hanno ricevuto solo "please read status.carlhost.com" o "we\'ll check during today". Le VPS bloccate sono state spostate su un nodo nuovo ("in 15 minuti sei online").', lesson: 'Prima di annunciare "tutto online" controlla le VPS una per una. Ai ticket rispondi con causa, cosa fai e un orario: il link alla status page da solo non basta.' },
      next: [{ to: 'lento', label: 'È online ma lentissimo' }, { to: 'compenso', label: 'Chiede un compenso per il disservizio' }],
    },

    /* ---------------------------------------------------------------- DDoS */
    ddos: {
      type: 'question', kicker: 'Rete', title: 'Cosa sta succedendo?',
      text: 'La protezione DDoS PletX.net è inclusa su tutti i servizi. Capisci se c\'è un attacco o se è il filtro a dare fastidio.',
      options: [
        { to: 'ddos-attacco', label: 'È sotto attacco', hint: 'Server o gioco irraggiungibile, giocatori a 0', tone: 'no', icon: 'bolt' },
        { to: 'ddos-filtro', label: 'Il filtro blocca il traffico buono', hint: 'Certificato strano, pagina di verifica, SSH che cade', tone: 'maybe', icon: 'shield' },
      ],
    },
    'ddos-attacco': {
      type: 'tips', kicker: 'DDoS · attacco', title: 'Attacco DDoS in corso',
      text: 'Il cliente sta perdendo utenti adesso: agisci prima di scrivere lunghe spiegazioni.',
      prio: 'urgente', dept: 'AntiDDoS & Abuse',
      steps: [
        'Rispondi subito che stai intervenendo.',
        'Controlla il pannello anti-DDoS per l\'IP del cliente: attacco rilevato, tipo (L4/L7), porte colpite.',
        'Per i giochi (FiveM, Minecraft, Rust…) verifica che sia attivo il profilo di filtro per quel gioco e la porta giusta.',
        'Se l\'attacco supera la protezione o il filtro non basta, passa subito il caso a chi gestisce la rete.',
        'Quando è risolto, spiega cosa è stato cambiato e cosa deve fare se ricapita (aprire un ticket con orario e porta).',
      ],
      say: [
        { en: 'Hello [name],\n\nwe see the attack on [IP/port] and we are adjusting the filter now. I will update you within [minutes] minutes.', it: 'Ciao [nome],\n\nvediamo l\'attacco su [IP/porta] e stiamo regolando il filtro adesso. Ti aggiorno entro [minuti] minuti.' },
        { en: 'Hello [name],\n\nthe attack is now filtered: we enabled the [game] protection profile on port [port]. Your players should be able to connect again. If it happens again, open a ticket with the time and the port and we will check it right away.', it: 'Ciao [nome],\n\nl\'attacco ora è filtrato: abbiamo attivato il profilo di protezione per [gioco] sulla porta [porta]. I giocatori dovrebbero riuscire a rientrare. Se ricapita, apri un ticket con orario e porta e controlliamo subito.' },
      ],
      avoid: ['Rispondere solo "AntiDDoS fixed": il cliente non sa cosa è cambiato né cosa fare la prossima volta.', 'Chiedere al cliente di cambiare IP come prima soluzione.'],
      case: { fact: 'Un server FiveM con 60 giocatori è sceso a 0 durante un attacco. Il filtro è stato sistemato in fretta, ma la risposta diceva solo "AntiDDoS fixed".', lesson: 'Intervento veloce: bene. Aggiungi sempre una riga su cosa è cambiato.' },
      next: [{ to: 'compenso', label: 'Chiede un compenso' }, { to: 'start', label: 'Altro ticket' }],
    },
    'ddos-filtro': {
      type: 'tips', kicker: 'DDoS · filtro', title: 'Il filtro blocca traffico legittimo',
      text: 'Se non c\'è un attacco e il filtro rompe il sito o SSH, il cliente ha ragione: va sistemato in fretta.',
      prio: 'alta', dept: 'AntiDDoS & Abuse',
      steps: [
        'Verifica nel pannello anti-DDoS se il filtro L7 (HTTP) è attivo sull\'IP e se ci sono stati attacchi.',
        'Se non ci sono attacchi e il filtro intercetta HTTPS (certificato "antiddos/flowproxy" o pagina "Authentication required"), disattiva il filtro L7 su quell\'IP o sulle porte 80/443.',
        'Controlla che SSH (porta 22) non venga resettato; se sì, aggiungi un\'eccezione.',
        'Spiega al cliente cosa hai cambiato e che la protezione L3/L4 resta attiva.',
        'Se il problema è nato da una modifica nostra (es. nuova protezione L7), avvisa il resto dello staff: altri clienti potrebbero avere lo stesso problema.',
      ],
      say: [
        { en: 'Hello [name],\n\nyou are right: there was no attack, and the new Layer 7 filter was intercepting HTTPS on your IP. We have disabled it for [IP/ports 80 and 443]. Network-level DDoS protection is still active.\n\nPlease check your website and SSH again and let me know.', it: 'Ciao [nome],\n\nhai ragione: non c\'era nessun attacco, ed era il nuovo filtro Layer 7 a intercettare l\'HTTPS sul tuo IP. Lo abbiamo disattivato per [IP/porte 80 e 443]. La protezione DDoS a livello di rete resta attiva.\n\nRiprova il sito e SSH e fammi sapere.' },
      ],
      avoid: ['Lasciare il filtro attivo "per sicurezza" se rompe il servizio del cliente.'],
      case: { fact: 'Novembre 2026: durante l\'introduzione della protezione Layer 7, un cliente ha visto il suo sito sostituito da un certificato autofirmato del filtro. Il filtro L7 è stato disattivato per lui e gli è stato spiegato perché.', lesson: 'Quando cambiamo qualcosa sulla rete, aspettati ticket simili e prepara una risposta comune.' },
      next: [{ to: 'start', label: 'Altro ticket' }],
    },

    /* ---------------------------------------------------------------- lento */
    lento: {
      type: 'tips', kicker: 'Tecnico · prestazioni', title: 'Lento, disco o errori di I/O',
      text: 'Sui piani VPS Storage (dischi HDD condivisi) è il tema più frequente. Serve un controllo vero e una spiegazione onesta dei limiti.',
      prio: 'alta', dept: 'Technical Support',
      steps: [
        'Leggi i test che ha mandato (fio, dd, iostat): spesso sono già precisi. Se non ne ha mandati, chiedine uno con il comando qui sotto.',
        'Controlla il nodo: carico, stato del RAID/array, operazioni interne in corso (rebuild, cache, manutenzioni).',
        'Confronta con i limiti del piano: sui volumi HDD condivisi 40 MB/s e 100 IOPS sostenuti, con picchi fino a 80 MB/s e 200 IOPS. Sono massimi, non valori garantiti.',
        'Se il nodo ha avuto un incidente, dillo con orario e causa: errori XFS e "rcu stall" nella VPS spesso sono I/O in pausa sull\'host.',
        'Se le prestazioni restano sotto i limiti, passa il caso a chi gestisce lo storage. Per i volumi HDD niente spostamenti: non c\'è un altro nodo HDD e il servizio chiude il 2 gennaio 2027. Ricordalo e consiglia il backup.',
        'Torna dal cliente con un aggiornamento entro l\'orario promesso, anche se non è ancora risolto.',
      ],
      say: [
        { en: 'Hello [name],\n\nto check the disk speed, please run this test on the affected volume and paste the result here:\n\nfio --name=test --filename=[/data/testfile] --size=1G --rw=write --bs=1M --direct=1 --runtime=60 --time_based\n\nThen delete the test file.', it: 'Ciao [nome],\n\nper controllare la velocità del disco, lancia questo test sul volume interessato e incolla qui il risultato:\n\nfio --name=test --filename=[/data/testfile] --size=1G --rw=write --bs=1M --direct=1 --runtime=60 --time_based\n\nPoi cancella il file di prova.' },
        { en: 'Hello [name],\n\nthank you for the detailed tests. This morning, between [time] and [time], the host node had a temporary storage incident and I/O was paused for several VPS, including yours. That is what you saw as XFS traces and RCU stall warnings. It is resolved and the disks show no errors.\n\nAs a reminder, on shared HDD storage each volume can reach up to 40 MB/s and 100 IOPS sustained (bursts up to 80 MB/s and 200 IOPS); these are maximums, not guaranteed values.\n\nIf your results stay far below that in the next days, reply here with a new test and we will keep working on it.\n\nPlease note: as announced by email, all HDD services will be discontinued on 2 January 2027. Until then the service works normally and we will not modify your data; please back up your volume before that date.', it: 'Ciao [nome],\n\ngrazie per i test dettagliati. Stamattina, tra le [ora] e le [ora], il nodo ha avuto un problema temporaneo allo storage e l\'I/O di diverse VPS, compresa la tua, è rimasto in pausa. Sono gli errori XFS e gli avvisi "RCU stall" che hai visto. Ora è risolto e i dischi non mostrano errori.\n\nTi ricordo che sullo storage HDD condiviso ogni volume arriva al massimo a 40 MB/s e 100 IOPS sostenuti (picchi fino a 80 MB/s e 200 IOPS): sono massimi, non valori garantiti.\n\nSe nei prossimi giorni resti molto sotto questi valori, rispondi qui con un nuovo test e continuiamo a lavorarci.\n\nTi ricordo che, come annunciato via email, tutti i servizi HDD chiudono il 2 gennaio 2027. Fino ad allora il servizio funziona normalmente e non tocchiamo i tuoi dati; fai un backup del volume prima di quella data.' },
      ],
      avoid: [
        'Negare il problema prima di aver guardato il nodo.',
        'Promettere velocità che il piano non garantisce.',
        'Chiudere il ticket mentre il cliente sta ancora mandando test.',
      ],
      case: { fact: 'Dicembre 2026, nodo HDD2: RAM piena e in swap, i due dischi a circa 180 IOPS ciascuno all\'80–99 %. Upgrade RAM il 5 dicembre sera, cache NVMe provata e tolta il 6 mattina, incidente storage il 6 dalle 7:30 alle 9:30. Le risposte migliori del 5–6 dicembre spiegavano il nodo con numeri e orari, rispondevano a ogni domanda del cliente e davano il comando fio per ripetere il test.', lesson: 'Con tanti clienti sullo stesso nodo, spiega cosa succede sul nodo con numeri e orari: i clienti tecnici si calmano quando vedono i dati.' },
      next: [{ to: 'compenso', label: 'Chiede un compenso' }, { to: 'rimborso', label: 'Vuole il rimborso' }],
    },

    /* ---------------------------------------------------------------- rete */
    rete: {
      type: 'tips', kicker: 'Tecnico · rete', title: 'Rete, IP, firewall e traffico',
      text: 'Richieste di IPv6, IP dedicati, DNS inverso, firewall e limiti di traffico. Di solito non sono urgenti, ma la risposta deve essere precisa.',
      prio: 'normale', dept: 'Technical Support',
      steps: [
        'Apri il servizio e la scheda prodotto: cosa include il piano (IPv4 dedicato, IPv6, traffico mensile)?',
        'IPv6: se il piano la prevede, assegnala dal pannello e manda indirizzo, gateway e prefisso. Se non la prevede, dillo chiaramente e annota la richiesta per il titolare (molte richieste = segnale per il listino).',
        'DNS inverso (PTR): impostalo solo per IP del cliente e con un hostname che punta già a quell\'IP.',
        'Firewall: spiega se si gestisce dal pannello o dal sistema operativo; non disattivare la protezione DDoS per "aprire" porte.',
        'Traffico: confronta il limite nel pannello con quello del prodotto in WHMCS. Se il pannello è cambiato senza motivo, correggilo e spiega.',
      ],
      say: [
        { en: 'Hello [name],\n\nwe have assigned an IPv6 subnet to [service]:\n\nAddress: [address]\nPrefix: /[64]\nGateway: [gateway]\n\nIf your system does not pick it up automatically, add it to the network configuration and restart networking.', it: 'Ciao [nome],\n\nabbiamo assegnato una subnet IPv6 a [servizio]:\n\nIndirizzo: [indirizzo]\nPrefisso: /[64]\nGateway: [gateway]\n\nSe il sistema non la prende da solo, aggiungila alla configurazione di rete e riavvia la rete.' },
        { en: 'Hello [name],\n\nthank you for noticing. The traffic limit shown in the panel was changed by mistake; we have restored it to [limit] as included in your plan.', it: 'Ciao [nome],\n\ngrazie per la segnalazione. Il limite di traffico nel pannello era stato cambiato per errore; lo abbiamo riportato a [limite], come previsto dal tuo piano.' },
      ],
      avoid: ['Promettere IPv6 o IP aggiuntivi su piani che non li prevedono senza sentire il titolare.', 'Rispondere solo "fixed" a un cambio di limiti: il cliente vuole sapere se è stato un errore o una nuova regola.'],
      case: { fact: 'Le richieste di IPv6 sono state le più frequenti in questa categoria, soprattutto sui piani Storage. Un cliente ha visto il traffico passare da illimitato a 5 TB nel pannello senza preavviso; è stato corretto con un "fixed".', lesson: 'Se un limite cambia per errore, dillo: altrimenti il cliente pensa a un cambio di condizioni nascosto.' },
      next: [{ to: 'ddos', label: 'È un problema del filtro DDoS' }, { to: 'start', label: 'Altro ticket' }],
    },

    /* ---------------------------------------------------------------- attivazione */
    attivazione: {
      type: 'tips', kicker: 'Ordini', title: 'Ha pagato ma il servizio non è attivo',
      text: 'Il cliente ha speso soldi e non ha niente in mano: è il momento in cui la fiducia si perde più in fretta.',
      prio: 'alta', dept: 'Invoice & Account',
      steps: [
        'In WHMCS apri il cliente: la fattura è pagata? L\'ordine è in "Pending" o fermo al controllo antifrode?',
        'Se la fattura non risulta pagata, vai al caso "Pagamenti" e chiedi la prova del pagamento.',
        'Se è pagata ma l\'ordine è fermo: accettalo (Accept Order) e lancia la creazione del modulo, oppure crealo a mano.',
        'Per le VPS: ricorda al cliente che deve completare la configurazione nell\'area clienti (sistema operativo, hostname).',
        'Se la consegna richiede tempo (es. VDS o server su misura), di\' un orario preciso, non "during today".',
        'Quando è attivo, conferma con i passi per accedere.',
      ],
      say: [
        { en: 'Hello [name],\n\nyour payment for invoice #[number] is confirmed. The order was waiting for a manual check; it is now accepted and your [service] is being created. You will receive the access details by email within [time].', it: 'Ciao [nome],\n\nil pagamento della fattura n. [numero] è confermato. L\'ordine aspettava un controllo manuale: ora è accettato e il tuo [servizio] è in creazione. Riceverai i dati di accesso per email entro [tempo].' },
        { en: 'Hello [name],\n\nyour VPS is ready, but its setup is not complete yet: in the client area open [service] and choose the operating system and hostname. The installation takes a few minutes.', it: 'Ciao [nome],\n\nla tua VPS è pronta ma la configurazione non è ancora completa: nell\'area clienti apri [servizio] e scegli sistema operativo e hostname. L\'installazione richiede pochi minuti.' },
      ],
      avoid: ['Scrivere "your server will be ready during today" senza un orario e senza controllare dov\'è fermo l\'ordine.'],
      case: { fact: 'Vari clienti hanno aspettato un giorno o più dopo il pagamento e hanno aperto più ticket ("no VPS?", "long delay in deployment").', lesson: 'Controlla gli ordini in Pending ogni mattina: un ordine accettato prima evita il ticket.' },
      next: [{ to: 'pagamenti', label: 'Il pagamento non risulta' }, { to: 'start', label: 'Altro ticket' }],
    },

    /* ---------------------------------------------------------------- pagamenti */
    pagamenti: {
      type: 'question', kicker: 'Pagamenti', title: 'Che problema ha con il pagamento?',
      text: 'Prima di tutto chiedi la prova: ID transazione, notifica PayPal o PDF del bonifico.',
      options: [
        { to: 'pag-crypto', label: 'Crypto non registrata', hint: 'NOWPayments, USDT, importo residuo', tone: 'maybe', icon: 'coin' },
        { to: 'pag-paypal', label: 'PayPal doppio o senza ordine', hint: 'Due addebiti, nessun ordine', tone: 'maybe', icon: 'card' },
        { to: 'pag-bonifico', label: 'Bonifico non arrivato', hint: 'Fattura ancora Unpaid', tone: 'neutral', icon: 'bank' },
        { to: 'pag-prezzo', label: 'Prezzo o rinnovo diverso', hint: 'Il rinnovo costa più del previsto', tone: 'neutral', icon: 'euro' },
        { to: 'pag-metodo', label: 'Vuole un altro metodo', hint: 'Alipay, PayPal, come si paga', tone: 'neutral', icon: 'question' },
      ],
    },
    'pag-crypto': {
      type: 'tips', kicker: 'Pagamenti · crypto', title: 'Pagamento crypto non registrato',
      text: 'Con NOWPayments capita che arrivi un importo un po\' più basso (commissioni, cambio) e la fattura resti aperta per pochi centesimi.',
      prio: 'alta', dept: 'Invoice & Account',
      steps: [
        'Chiedi l\'ID della transazione (TXID) e la rete usata (es. BSC, TRON).',
        'Cerca il pagamento nella dashboard di NOWPayments: stato (confirmed, partially_paid, expired) e importo arrivato.',
        'Se è "partially_paid" per pochi centesimi, aggiungi la differenza come credito o segna la fattura pagata con una nota interna.',
        'Se il cliente ha pagato due volte per coprire il residuo, l\'importo in più va come credito sull\'account: diglielo.',
        'Se la transazione non è ancora confermata sulla rete, spiegalo e di\' che si aggiorna da sola.',
      ],
      say: [
        { en: 'Hello [name],\n\nto find your payment, please send us the transaction ID (TXID) and the network you used.', it: 'Ciao [nome],\n\nper trovare il pagamento, mandaci l\'ID della transazione (TXID) e la rete che hai usato.' },
        { en: 'Hello [name],\n\nwe found your payment on NOWPayments. It arrived [amount] short because of network fees, so the invoice stayed open. We have marked invoice #[number] as paid and added the extra [amount] from your second payment to your account credit.', it: 'Ciao [nome],\n\nabbiamo trovato il pagamento su NOWPayments. Mancavano [importo] per le commissioni di rete, quindi la fattura era rimasta aperta. Abbiamo segnato pagata la fattura n. [numero] e aggiunto i [importo] in più del secondo pagamento al tuo credito.' },
      ],
      avoid: ['Chiedere di pagare di nuovo un residuo di pochi centesimi.'],
      case: { fact: 'Un cliente ha pagato in USDT su BSC; restavano 0,03 € da saldare e per coprirli ha fatto un secondo pagamento da 5 €. Entrambe le fatture restavano Unpaid.', lesson: 'I residui piccoli si chiudono a mano, con una nota interna.' },
      next: [{ to: 'attivazione', label: 'Ora va attivato il servizio' }],
    },
    'pag-paypal': {
      type: 'tips', kicker: 'Pagamenti · PayPal', title: 'Addebito PayPal doppio o senza ordine',
      prio: 'alta', dept: 'Invoice & Account',
      text: 'Il cliente vede soldi usciti e nessun ordine: va controllato in fretta.',
      steps: [
        'Chiedi la notifica di PayPal o l\'ID della transazione (non la password, non screenshot di tutto il conto).',
        'Cerca la transazione nel conto PayPal di CarlHost e nel registro dei gateway di WHMCS (Billing › Gateway Log).',
        'Se un addebito è doppio o senza ordine: rimborsalo da PayPal, oppure, se il cliente preferisce, mettilo come credito.',
        'Se uno dei due è un\'autorizzazione non incassata, spiega che sparirà da sola entro pochi giorni.',
        'Scrivi una nota interna con gli ID delle transazioni e cosa hai fatto.',
      ],
      say: [
        { en: 'Hello [name],\n\nwe found both PayPal transactions ([ID 1] and [ID 2]). The second one is a duplicate: we have refunded it to your PayPal account, you should see it within [days] days. Your order #[number] is active.', it: 'Ciao [nome],\n\nabbiamo trovato entrambe le transazioni PayPal ([ID 1] e [ID 2]). La seconda è un doppione: l\'abbiamo rimborsata sul tuo PayPal, la vedrai entro [giorni] giorni. Il tuo ordine n. [numero] è attivo.' },
      ],
      avoid: ['Chiedere la stessa prova due volte: se l\'hai già chiesta, rileggi il ticket prima di rispondere.'],
      next: [{ to: 'attivazione', label: 'Ora va attivato il servizio' }],
    },
    'pag-bonifico': {
      type: 'tips', kicker: 'Pagamenti · bonifico', title: 'Bonifico non ancora arrivato',
      prio: 'normale', dept: 'Invoice & Account',
      text: 'Il bonifico SEPA arriva quando lo riceviamo, di solito in 1–2 giorni lavorativi.',
      steps: [
        'Chiedi il PDF o la ricevuta del bonifico con la data e il CRO/TRN.',
        'Controlla l\'estratto conto: se è arrivato, registra il pagamento sulla fattura in WHMCS.',
        'Se non è ancora arrivato, spiega i tempi e di\' quando ricontrolli.',
        'Se ha scritto il numero della fattura sbagliato nella causale, abbina il pagamento a mano.',
      ],
      say: [
        { en: 'Hello [name],\n\nthank you, we received the receipt. A SEPA transfer usually takes 1–2 business days to reach us; we will check again on [day] and activate the service as soon as it arrives.', it: 'Ciao [nome],\n\ngrazie, abbiamo ricevuto la ricevuta. Un bonifico SEPA di solito arriva in 1–2 giorni lavorativi; ricontrolliamo [giorno] e attiviamo il servizio appena arriva.' },
      ],
      next: [{ to: 'attivazione', label: 'Ora va attivato il servizio' }],
    },
    'pag-prezzo': {
      type: 'tips', kicker: 'Pagamenti · prezzo', title: 'Il prezzo o il rinnovo è diverso',
      prio: 'normale', dept: 'Invoice & Account',
      text: 'Capisci se è un nostro errore (codice non applicato, prezzo sbagliato) o un cambio di listino.',
      steps: [
        'Apri il servizio in WHMCS: prezzo ricorrente, codice promozionale, data dell\'ordine.',
        'Se il codice promozionale doveva valere anche sui rinnovi e non è applicato, correggi il prezzo ricorrente.',
        'Se il prezzo è cambiato per un cambio di listino, spiega il motivo e la data; i Termini dicono che il rinnovo avviene al prezzo in vigore.',
        'Eventuali eccezioni o sconti fuori listino li decide il titolare: non prometterli.',
      ],
      say: [
        { en: 'Hello [name],\n\nyou are right: the [code] discount was not applied to the recurring price. We have corrected it, and the next renewal will be [price].', it: 'Ciao [nome],\n\nhai ragione: lo sconto [codice] non era applicato al prezzo ricorrente. L\'abbiamo corretto e il prossimo rinnovo sarà di [prezzo].' },
        { en: 'Hello [name],\n\nthe renewal price changed because [reason, e.g. our RAM supplier increased its prices]. The price you see already includes the [code] discount. As our Terms say, services renew at the price in force at that time; you can cancel at any time from the client area.', it: 'Ciao [nome],\n\nil prezzo del rinnovo è cambiato perché [motivo, es. il nostro fornitore di RAM ha aumentato i prezzi]. Il prezzo che vedi include già lo sconto [codice]. Come dicono i Termini, i servizi si rinnovano al prezzo in vigore in quel momento; puoi disdire quando vuoi dall\'area clienti.' },
      ],
      avoid: ['Cambiare il prezzo senza scriverlo nella nota interna.'],
      next: [{ to: 'promo', label: 'Ha dimenticato un codice sconto' }],
    },
    'pag-metodo': {
      type: 'tips', kicker: 'Pagamenti · metodi', title: 'Chiede un altro metodo di pagamento',
      prio: 'bassa', dept: 'Invoice & Account',
      text: 'Accettiamo carta, PayPal, bonifico SEPA e crypto tramite NOWPayments.',
      steps: [
        'Spiega i metodi disponibili e dove si sceglie (nella fattura, menu "Payment method").',
        'Per metodi che non abbiamo (es. Alipay): proponi la crypto o la carta, non promettere di aggiungerlo.',
        'Se il pagamento con carta fallisce, chiedi l\'errore che vede e prova a suggerire PayPal.',
      ],
      say: [
        { en: 'Hello [name],\n\nwe accept card, PayPal, SEPA bank transfer and cryptocurrencies (through NOWPayments). You can choose the method on the invoice page, under "Payment method". We do not support [method] at the moment.', it: 'Ciao [nome],\n\naccettiamo carta, PayPal, bonifico SEPA e criptovalute (tramite NOWPayments). Il metodo si sceglie nella pagina della fattura, alla voce "Payment method". Al momento [metodo] non è disponibile.' },
      ],
      next: [{ to: 'start', label: 'Altro ticket' }],
    },

    /* ---------------------------------------------------------------- rimborso */
    rimborso: {
      type: 'question', kicker: 'Rimborsi', title: 'In che situazione è il cliente?',
      text: 'Controlla in WHMCS data e ora del pagamento e la data dell\'ordine. Le regole sono nei Termini §12 e §13.',
      options: [
        { to: 'rimb-24h', label: 'Ha pagato da meno di 24 ore', hint: 'Rimborso sempre possibile', tone: 'yes', icon: 'clock' },
        { to: 'rimb-chiuso', label: 'Il servizio lo chiudiamo noi', hint: 'Chiusura servizi HDD il 2/1/2027', tone: 'maybe', icon: 'server' },
        { to: 'rimb-recesso', label: 'Consumatore UE entro 14 giorni', hint: 'Recesso: pro rata', tone: 'maybe', icon: 'user' },
        { to: 'rimb-no', label: 'Oltre 24 ore, nessuna eccezione', hint: 'Non ha diritto al rimborso', tone: 'no', icon: 'x' },
      ],
    },
    'rimb-24h': {
      type: 'tips', kicker: 'Rimborso · 24 ore', title: 'Pagamento di meno di 24 ore fa',
      prio: 'normale', dept: 'Invoice & Account',
      text: 'I Termini lo prevedono: rimborsa con lo stesso metodo, quando possibile.',
      steps: [
        'Verifica l\'ora del pagamento (non dell\'ordine) e che il ticket sia arrivato entro 24 ore.',
        'Cancella il servizio e la fattura in WHMCS.',
        'Rimborsa dal gateway (PayPal, carta) o, se non si può (es. crypto), concorda con il cliente come.',
        'Scrivi in nota interna importo, metodo e data del rimborso.',
      ],
      say: [
        { en: 'Hello [name],\n\nyour payment was made less than 24 hours ago, so you are entitled to a refund. We have cancelled [service] and refunded [amount] to your [payment method]. It usually shows up within [days] days.', it: 'Ciao [nome],\n\nhai pagato meno di 24 ore fa, quindi hai diritto al rimborso. Abbiamo cancellato [servizio] e rimborsato [importo] su [metodo]. Di solito arriva entro [giorni] giorni.' },
      ],
      next: [{ to: 'start', label: 'Altro ticket' }],
    },
    'rimb-chiuso': {
      type: 'tips', kicker: 'Rimborso · servizio chiuso da noi', title: 'Chiudiamo noi il servizio',
      prio: 'normale', dept: 'Invoice & Account',
      text: 'Caso attuale: tutti i servizi HDD (VPS Storage) chiudono il 2 gennaio 2027 (email del 6 dicembre). Termini §13: se terminiamo noi un servizio, la parte non usata del periodo va come credito sull\'account. Il titolare ha deciso: credito sì, rimborsi in denaro no.',
      steps: [
        'Guarda la prossima scadenza del servizio. Se è il 2 gennaio, il servizio semplicemente non si rinnova: nessun addebito, niente da accreditare.',
        'Se la scadenza è dopo il 2 gennaio, calcola i giorni dal 2 gennaio alla scadenza e aggiungili come credito (Clients › Add Credit) con la descrizione "Chiusura HDD 02/01/2027".',
        'Ricorda: fino al 2 gennaio il servizio funziona e non tocchiamo i dati; dopo vengono cancellati e non si recuperano. Niente migrazioni: non c\'è un altro nodo HDD.',
        'Consiglia il backup prima del 2 gennaio e, se serve spazio, i piani VPS su carlhost.com/vps (o un server dedicato per prestazioni garantite).',
        'Se il cliente vuole i soldi indietro, cita il recesso, la legge dei consumatori o minaccia un chargeback: passa il caso al titolare e non rispondere da solo.',
      ],
      say: [
        { en: 'Hello [name],\n\nthank you for your message, and I am sorry for the trouble. As announced by email, all HDD services will be discontinued on 2 January 2027, and there is no other HDD node, so we cannot migrate or replace the volume.\n\nUntil then your service works normally and we will not modify your data. After that date the data cannot be recovered, so please back up your volume before 2 January.\n\nYour service is paid until [due date]: the remaining [days] days after 2 January ([amount]) have been added to your account as credit, as stated in our Terms (section 13). You can use it for any of our services, for example [plan].', it: 'Ciao [nome],\n\ngrazie per il messaggio e mi dispiace per il disagio. Come annunciato via email, tutti i servizi HDD chiudono il 2 gennaio 2027 e non c\'è un altro nodo HDD, quindi non possiamo migrare o sostituire il volume.\n\nFino ad allora il servizio funziona normalmente e non tocchiamo i tuoi dati. Dopo quella data i dati non si possono recuperare: fai un backup del volume prima del 2 gennaio.\n\nIl servizio è pagato fino al [scadenza]: i [giorni] giorni rimanenti dopo il 2 gennaio ([importo]) sono stati aggiunti al tuo credito, come previsto dai nostri Termini (punto 13). Puoi usarlo per qualsiasi nostro servizio, ad esempio [piano].' },
        { en: 'Hello [name],\n\nyour service renews on 2 January 2027, the day the HDD services end, so it will simply not be renewed and no further charges will be made. Please back up your data before that date.', it: 'Ciao [nome],\n\nil tuo servizio si rinnova il 2 gennaio 2027, il giorno in cui chiudono i servizi HDD, quindi semplicemente non verrà rinnovato e non ci saranno altri addebiti. Fai un backup dei dati prima di quella data.' },
      ],
      avoid: [
        'Rispondere solo "non è possibile, l\'hai accettato al momento dell\'acquisto": di\' sempre cosa riceve (il credito) e citare il punto 13 dei Termini.',
        'Minacce come "any further tickets will be ignored", "legal action" o "we will suspend your account": le decide e le scrive solo il titolare.',
        'Promettere migrazioni o proroghe dopo il 2 gennaio.',
      ],
      case: { fact: '6 dicembre 2026: dopo l\'email sulla chiusura dei servizi HDD sono arrivate molte richieste di rimborso. Le risposte che spiegavano data, backup, credito dei giorni rimanenti e alternative hanno chiuso il caso; quelle secche ("rimborso non possibile, ulteriori ticket saranno ignorati") hanno portato a ticket nuovi, più lunghi, con minacce di chargeback.', lesson: 'Stessa decisione, tono diverso: spiega cosa riceve il cliente e lascia le risposte dure al titolare.' },
      next: [{ to: 'difficile', label: 'Il cliente minaccia chargeback o recensioni' }],
    },
    'rimb-recesso': {
      type: 'tips', kicker: 'Rimborso · recesso', title: 'Consumatore UE entro 14 giorni',
      prio: 'normale', dept: 'Invoice & Account',
      text: 'Termini §12: un consumatore UE può recedere entro 14 giorni dall\'ordine senza motivo. Rimborsiamo quanto pagato meno i giorni già usati.',
      steps: [
        'Verifica che sia un consumatore (non un\'azienda con partita IVA) con indirizzo nell\'UE, e che siano passati meno di 14 giorni dall\'ordine.',
        'Calcola: importo pagato − (importo / giorni del periodo × giorni usati).',
        'Cancella il servizio e rimborsa con lo stesso metodo di pagamento.',
        'Se hai dubbi su chi è consumatore, chiedi al titolare.',
      ],
      say: [
        { en: 'Hello [name],\n\nwe have received your withdrawal. You used the service for [days] days, so we are refunding [amount] of the [total] you paid to your [payment method]. [Service] has been cancelled.', it: 'Ciao [nome],\n\nabbiamo ricevuto il tuo recesso. Hai usato il servizio per [giorni] giorni, quindi ti rimborsiamo [importo] dei [totale] pagati, su [metodo]. [Servizio] è stato cancellato.' },
      ],
      next: [{ to: 'start', label: 'Altro ticket' }],
    },
    'rimb-no': {
      type: 'tips', kicker: 'Rimborso · no', title: 'Rimborso non dovuto',
      prio: 'normale', dept: 'Invoice & Account',
      text: 'Si può dire di no, ma con gentilezza e con la regola in mano. E offrendo cosa si può fare.',
      steps: [
        'Controlla che non ci sia un nostro problema dietro (disservizi, prestazioni sotto i limiti): in quel caso vale lo SLA.',
        'Rispondi citando il punto 13 dei Termini.',
        'Offri le alternative: disdetta a fine periodo, cambio piano (paga solo la differenza), credito SLA se ci sono stati disservizi.',
        'Se il cliente insiste con argomenti nuovi, passa il caso al titolare invece di ripetere il no.',
      ],
      say: [
        { en: 'Hello [name],\n\nI understand. As our Terms of Service say (section 13), payments can be refunded within 24 hours; after that, the period already paid is not refunded.\n\nWhat we can do: [cancel the service at the end of the period so you are not charged again / move you to a plan that fits better / add an SLA credit for the downtime on [date]]. Let me know which you prefer.', it: 'Ciao [nome],\n\ncapisco. Come dicono i nostri Termini (punto 13), i pagamenti si possono rimborsare entro 24 ore; dopo, il periodo già pagato non viene rimborsato.\n\nQuello che possiamo fare: [disdire il servizio a fine periodo così non paghi più / spostarti su un piano più adatto / aggiungere un credito SLA per il disservizio del [data]]. Dimmi cosa preferisci.' },
      ],
      avoid: ['Tono secco o minacce ("any further waste of time…").', 'Inventare regole che non sono nei Termini.'],
      next: [{ to: 'compenso', label: 'Ci sono stati disservizi: credito SLA' }, { to: 'difficile', label: 'Il cliente si arrabbia' }],
    },

    /* ---------------------------------------------------------------- promo */
    promo: {
      type: 'tips', kicker: 'Promozioni', title: 'Upgrade LES e codici sconto',
      text: 'Molti clienti arrivano da LowEndSpirit / LowEndTalk con la promozione LES: upgrade gratuito (+RAM, +SSD o +1 core) e codice sconto.',
      prio: 'normale', dept: 'Sales Team',
      steps: [
        'Controlla in WHMCS che l\'ordine sia pagato e che il servizio rientri nella promozione (condizioni nel post LES ufficiale).',
        'Se il cliente chiede se vale anche con un account LET invece che LES, segui le condizioni del post; nel dubbio chiedi al titolare.',
        'Applica l\'upgrade nel pannello di virtualizzazione (RAM, disco o core) e scrivilo nella nota interna con "LES".',
        'Chiedi al cliente di riavviare la VPS dal pannello (non dal sistema) perché l\'upgrade si veda; per il disco va anche esteso il file system.',
        'Codice dimenticato all\'ordine: applica lo sconto al prezzo ricorrente dal prossimo rinnovo e diglielo.',
      ],
      say: [
        { en: 'Hello [name],\n\nthe LES upgrade (+[amount] [RAM/SSD/core]) is now applied to [service]. Please shut down and start the VPS from the control panel (a reboot from inside the system is not enough) so it can see the new resources.', it: 'Ciao [nome],\n\nl\'upgrade LES (+[quantità] [RAM/SSD/core]) è applicato a [servizio]. Spegni e riaccendi la VPS dal pannello (il riavvio dal sistema non basta) così vede le nuove risorse.' },
        { en: 'Hello [name],\n\nthe extra disk space is added. To use it, extend the partition and the file system, for example:\n\ngrowpart /dev/[vda] [1]\nresize2fs /dev/[vda1]   (ext4)\nxfs_growfs /   (XFS)', it: 'Ciao [nome],\n\nlo spazio disco in più è aggiunto. Per usarlo estendi partizione e file system, ad esempio:\n\ngrowpart /dev/[vda] [1]\nresize2fs /dev/[vda1]   (ext4)\nxfs_growfs /   (XFS)' },
        { en: 'Hello [name],\n\nno problem: we have applied the [code] discount to your recurring price, so it will be used from the next renewal ([date]).', it: 'Ciao [nome],\n\nnessun problema: abbiamo applicato lo sconto [codice] al prezzo ricorrente, quindi vale dal prossimo rinnovo ([data]).' },
      ],
      avoid: ['Rispondere solo "done": il cliente non sa che deve riavviare e riapre il ticket.', 'Dare upgrade fuori promozione senza scriverlo nella nota interna.'],
      case: { fact: 'Le richieste "LES" sono state la voce singola più frequente in Technical Support. Quasi sempre la risposta "done" è stata seguita da un secondo messaggio "please reboot".', lesson: 'Metti l\'istruzione per il riavvio già nella prima risposta.' },
      next: [{ to: 'start', label: 'Altro ticket' }],
    },

    /* ---------------------------------------------------------------- compenso */
    compenso: {
      type: 'question', kicker: 'Compensi', title: 'Da dove nasce la richiesta?',
      text: 'Due casi diversi: un compenso che abbiamo annunciato noi (es. giorni gratis per una manutenzione) o un credito SLA per un disservizio.',
      options: [
        { to: 'comp-annunciato', label: 'Compenso annunciato da noi', hint: '"As mentioned in your email…", es. 3 giorni', tone: 'yes', icon: 'gift' },
        { to: 'comp-sla', label: 'Credito SLA per un disservizio', hint: 'Uptime sotto il 99,9 %', tone: 'maybe', icon: 'chart' },
      ],
    },
    'comp-annunciato': {
      type: 'tips', kicker: 'Compenso annunciato', title: 'Compenso per una manutenzione',
      prio: 'normale', dept: 'SLA REQUEST',
      text: 'Se lo abbiamo promesso in un\'email, va dato a tutti quelli che lo chiedono e che erano sul nodo interessato.',
      steps: [
        'Verifica che il servizio fosse sul nodo della manutenzione annunciata.',
        'Sposta in avanti la data di scadenza (Next Due Date) del numero di giorni annunciato.',
        'Nota interna: "Compenso manutenzione [nodo]: +[giorni] giorni".',
        'Rispondi con la nuova data di scadenza.',
        'Se arrivano molti ticket uguali, valuta di applicare il compenso a tutti i servizi del nodo e mandare un\'email unica.',
      ],
      say: [
        { en: 'Hello [name],\n\nthank you for your patience during the maintenance. We have added [days] days to [service]: the next due date is now [date].', it: 'Ciao [nome],\n\ngrazie per la pazienza durante la manutenzione. Abbiamo aggiunto [giorni] giorni a [servizio]: la prossima scadenza ora è il [data].' },
      ],
      avoid: ['Rispondere solo "done": il cliente non sa cosa è cambiato.'],
      case: { fact: 'Dopo l\'annuncio dei 3 giorni di compenso per la manutenzione dei nodi HDD sono arrivati circa 50 ticket quasi identici in pochi giorni.', lesson: 'Se il compenso è per tutti, applicalo in automatico a tutti: risparmi decine di ticket.' },
      next: [{ to: 'start', label: 'Altro ticket' }],
    },
    'comp-sla': {
      type: 'tips', kicker: 'Credito SLA', title: 'Richiesta di credito SLA',
      prio: 'normale', dept: 'SLA REQUEST',
      text: 'Lo SLA dà un credito sul canone mensile del servizio se l\'uptime del mese scende sotto il 99,9 %.',
      steps: [
        'Controlla che la richiesta arrivi entro 14 giorni dalla fine del mese del disservizio, con ID servizio e orario.',
        'Verifica il disservizio sul monitoraggio e calcola l\'uptime del mese.',
        'Escludi i casi non coperti: manutenzione annunciata 48 ore prima, problemi del cliente, sospensioni per insoluti o abusi.',
        'Credito: 10 % del canone tra 99 % e 99,9 %; 25 % tra 95 % e 99 %; 50 % sotto 95 % (massimo 50 %).',
        'Aggiungi il credito all\'account e rispondi entro 5 giorni lavorativi.',
      ],
      say: [
        { en: 'Hello [name],\n\nwe checked our monitoring: [service] was unavailable for [duration] in [month], so its availability was [percent] %. Under our SLA this gives a credit of [credit percent] % of the monthly fee: we have added [amount] to your account credit.', it: 'Ciao [nome],\n\nabbiamo controllato il monitoraggio: [servizio] non è stato disponibile per [durata] a [mese], quindi la disponibilità è stata del [percentuale] %. Secondo il nostro SLA questo dà un credito del [percentuale credito] % del canone: abbiamo aggiunto [importo] al tuo credito.' },
        { en: 'Hello [name],\n\nthe interruption on [date] was a scheduled maintenance announced on [announcement date], more than 48 hours in advance, so it is not covered by the SLA (section 5). [If we offered a goodwill compensation, mention it here.]', it: 'Ciao [nome],\n\nl\'interruzione del [data] era una manutenzione annunciata il [data annuncio], più di 48 ore prima, quindi non è coperta dallo SLA (punto 5). [Se abbiamo offerto un compenso, citalo qui.]' },
      ],
      avoid: ['Dare crediti "a occhio" senza controllare il monitoraggio.', 'Pagare crediti SLA in denaro: si danno solo come credito.'],
      next: [{ to: 'start', label: 'Altro ticket' }],
    },

    /* ---------------------------------------------------------------- account */
    account: {
      type: 'tips', kicker: 'Account', title: 'Carta, email, verifica e dati',
      prio: 'bassa', dept: 'Invoice & Account',
      text: 'Richieste semplici, ma toccano dati personali e accessi: prima di tutto verifica chi scrive.',
      steps: [
        'Controlla che il ticket arrivi dall\'email registrata sull\'account (o da un contatto autorizzato). Se no, chiedi di scrivere da quella email.',
        'Rimuovere una carta o un metodo salvato: Clients › [cliente] › Pay Methods › elimina. Ricorda che senza metodo salvato il rinnovo automatico non parte.',
        'Cambio email: solo su richiesta dall\'email attuale; se il cliente non ha più accesso, chiedi una verifica dell\'identità (es. ultime fatture, dati di fatturazione) e decidi con il titolare.',
        'Email di verifica che non arriva: controlla il registro email di WHMCS, fai rinviare la mail, consiglia di guardare lo spam; se serve, verifica tu l\'email a mano.',
        'Trasferire l\'account o un servizio a un\'altra persona: serve la richiesta di entrambi.',
      ],
      say: [
        { en: 'Hello [name],\n\nwe have removed the saved payment methods from your account. Please note that without a saved method, renewals are not charged automatically: you will need to pay each invoice manually.', it: 'Ciao [nome],\n\nabbiamo rimosso i metodi di pagamento salvati dal tuo account. Senza un metodo salvato i rinnovi non vengono addebitati in automatico: dovrai pagare ogni fattura a mano.' },
        { en: 'Hello [name],\n\nfor security, we can only change the account email when the request comes from the current one. Please write to us from [current email, masked], or reply with [verification data] so we can verify your identity.', it: 'Ciao [nome],\n\nper sicurezza possiamo cambiare l\'email dell\'account solo se la richiesta arriva da quella attuale. Scrivici da [email attuale, oscurata] oppure rispondi con [dati di verifica] così verifichiamo la tua identità.' },
      ],
      avoid: ['Cambiare email o dati su richiesta di qualcuno che scrive da un\'altra email senza verifica.', 'Scrivere nel ticket dati completi di carte o documenti.'],
      next: [{ to: 'start', label: 'Altro ticket' }],
    },

    /* ---------------------------------------------------------------- prevendita */
    prevendita: {
      type: 'tips', kicker: 'Prevendita', title: 'Domande prima dell\'acquisto',
      prio: 'normale', dept: 'Sales Team',
      text: 'Chi chiede prima di comprare è un cliente quasi fatto. Risposte precise e veloci valgono una vendita.',
      steps: [
        'Rispondi a ogni domanda, nell\'ordine in cui le ha fatte.',
        'Dati utili: CarlHost è un provider italiano, AS218093, datacenter a Francoforte (Germania), dati sotto GDPR, protezione DDoS PletX.net inclusa, SLA 99,9 %.',
        'Per i documenti: Termini, SLA, AUP, Privacy e DPA (accordo sul trattamento dei dati) sono su carlhost.com.',
        'Se chiede una prova: per i game server c\'è la prova gratis di 3 giorni; per altro decide il titolare.',
        'Per offerte su misura o domande di prezzo, passa a commerciale.carlhost.com o al titolare.',
        'Se chiede di altri provider, parla di CarlHost: fatti nostri, mai giudizi sugli altri.',
      ],
      say: [
        { en: 'Hello [name],\n\nthank you for your interest. Here are the answers:\n\n1. [Answer 1]\n2. [Answer 2]\n\nCarlHost is an independent Italian provider with its own network (AS218093). Our servers are in Frankfurt, Germany, and DDoS protection is included on every service. Our Terms, SLA and DPA are available on carlhost.com.', it: 'Ciao [nome],\n\ngrazie per l\'interesse. Ecco le risposte:\n\n1. [Risposta 1]\n2. [Risposta 2]\n\nCarlHost è un provider italiano indipendente con una propria rete (AS218093). I server sono a Francoforte, in Germania, e la protezione DDoS è inclusa in ogni servizio. Termini, SLA e DPA sono su carlhost.com.' },
      ],
      avoid: ['Parlare male di altri provider.', 'Promettere prestazioni o prezzi non a listino.'],
      case: { fact: 'Un potenziale cliente ha chiesto, prima di comprare, se CarlHost avesse legami con un altro provider dello stesso mercato. La risposta è stata breve e chiara: nessun legame, infrastruttura in Germania, gestione indipendente.', lesson: 'Alle domande sulla fiducia rispondi con fatti verificabili.' },
      next: [{ to: 'start', label: 'Altro ticket' }],
    },

    /* ---------------------------------------------------------------- abuso */
    abuso: {
      type: 'tips', kicker: 'Abusi', title: 'Segnalazione di abuso o richiesta delle autorità',
      prio: 'alta', dept: 'AntiDDoS & Abuse',
      text: 'Segui la procedura interna sugli abusi (docs/abuse-procedure.md nella repo del sito). Qui solo i primi passi.',
      steps: [
        'Conferma la ricezione a chi segnala (obbligatorio per le segnalazioni DSA).',
        'Dai la priorità: Urgente (pedopornografia, attacchi in corso, phishing attivo, malware C2, minacce, ordini delle autorità) = intervento subito; Alta (malware, spam massivo, brute force) = entro 24 ore; Normale (copyright, contenuti contestati) = entro 72 ore.',
        'Trova il servizio e il cliente che avevano quell\'IP all\'orario dei fatti, non oggi.',
        'Salva segnalazione, log e azioni con data e ora. Mai scaricare o aprire materiale illecito.',
        'Le sospensioni e le risposte alle autorità le autorizza il titolare.',
      ],
      say: [
        { en: 'Hello,\n\nthank you for your report. We have received it and opened case [number]. We will investigate and take the appropriate action.', it: 'Buongiorno,\n\ngrazie per la segnalazione. L\'abbiamo ricevuta e aperto il caso [numero]. Verificheremo e prenderemo i provvedimenti necessari.' },
      ],
      avoid: ['Inoltrare al cliente i dati personali di chi ha segnalato.', 'Avvisare il cliente prima di aver sentito le autorità, nei casi di materiale pedopornografico.'],
      next: [{ to: 'start', label: 'Altro ticket' }],
    },

    /* ---------------------------------------------------------------- cliente difficile */
    difficile: {
      type: 'tips', kicker: 'Clienti difficili', title: 'Cliente arrabbiato o che minaccia',
      text: 'Minacce di chargeback, recensioni negative, post sui forum o "verifiche legali". Più il cliente alza i toni, più la risposta deve essere calma e precisa.',
      prio: 'normale', dept: 'Invoice & Account',
      steps: [
        'Rileggi tutto lo storico del cliente e dei suoi ticket prima di rispondere.',
        'Separa i fatti dalle emozioni: qual è la richiesta concreta?',
        'Controlla se ha ragione, anche solo in parte (disservizi, risposte sbagliate nostre, regole non rispettate da noi). Se sì, ammettilo.',
        'Rispondi una volta, punto per punto, citando Termini o SLA. Offri quello che le regole permettono.',
        'Se cita leggi, avvocati, chargeback o forum pubblici, passa il caso al titolare prima di rispondere ancora.',
        'Non chiudere il ticket per far finire la discussione.',
      ],
      say: [
        { en: 'Hello [name],\n\nI am sorry about your experience, and I have read your previous messages again. You are right about [point where we were wrong]: [what we do about it].\n\nAbout [request]: [answer, with the section of the Terms or SLA].\n\nI have also passed your ticket to the management, who will reply by [date].', it: 'Ciao [nome],\n\nmi dispiace per la tua esperienza e ho riletto i tuoi messaggi precedenti. Hai ragione su [punto in cui abbiamo sbagliato]: [cosa facciamo].\n\nRiguardo a [richiesta]: [risposta, con il punto dei Termini o dello SLA].\n\nHo anche passato il ticket alla direzione, che ti risponderà entro il [data].' },
      ],
      avoid: [
        'Frasi come "any further waste of time will not receive a response": finiscono negli screenshot sui forum.',
        'Rispondere a caldo, o rispondere a ogni messaggio del cliente con un messaggio più duro.',
        'Discutere nel ticket di chi ha ragione: porta fatti e regole.',
      ],
      case: { fact: '6 dicembre 2026: un cliente del servizio HDD a cui era stato risposto "not possible; you agreed to this at the time of purchase. Any further waste of time will not receive a response" ha aperto un nuovo ticket con la cronologia dei disservizi giorno per giorno, i Termini citati e la domanda "quanti giorni è stato davvero utilizzabile?". Altri hanno minacciato il chargeback.', lesson: 'Una risposta gentile con la regola giusta chiude il caso; una risposta secca lo apre di nuovo, più grande. Le risposte su minacce e chargeback le dà il titolare.' },
      next: [{ to: 'rimb-chiuso', label: 'È un servizio chiuso da noi' }, { to: 'rimb-no', label: 'Rimborso non dovuto' }],
    },
  },
};
