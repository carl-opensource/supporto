/*
  CarlHost support guide: English texts.
  Only the words live here. Everything else (links "to", icons, priorities, departments, reply templates)
  comes from assets/guide.js, which is the source of truth: assets/app.js merges the two by node id,
  and arrays of objects (options, next) by position. If you add or reorder something in guide.js,
  do the same here. Missing texts fall back to Italian.
*/
window.GUIDE_EN = {
  priorities: [
    { label: 'Urgent', first: '30 min', when: 'Service offline or not booting, DDoS attack in progress, risk of data loss, urgent abuse. Also at night and on weekends.' },
    { label: 'High', first: '2 hours', when: 'Paid but the service is not active, badly degraded performance, filter blocking legitimate traffic, double payment.' },
    { label: 'Normal', first: '8 hours', when: 'Refunds, SLA compensation, promotional upgrades, invoices, pre-sales questions.' },
    { label: 'Low', first: '24 hours', when: 'Account changes, email change, general questions.' },
  ],

  rules: [
    'First reply within the priority time, even if only to say you are checking and when you will be back.',
    'Every reply says three things: what you saw, what you did, what happens now. Never just "Done" or "fixed".',
    'Always calm and polite, even with customers who attack. Never write things like "any further waste of time will not receive a response".',
    'When you say no, quote the rule (Terms or SLA, with the section number) and say what the customer can have instead.',
    'Before touching payments, accounts or services, check that the person writing is the account owner.',
    'Do not promise refunds, dates or compensation you cannot decide: ask the owner and tell the customer when they will hear back.',
    'Reply in the customer\'s language if you know it; otherwise in plain English.',
    'Close the ticket only when the problem is solved or after 3 days without a reply from the customer.',
  ],

  policy: [
    { h: 'Refunds (Terms §13)', items: [
      'Within 24 hours of payment: refund with the same payment method, when possible.',
      'EU consumer within 14 days of the order (withdrawal, Terms §12): refund of what was paid minus the days already used.',
      'After 24 hours (and outside withdrawal): no refund, neither of credit nor of paid periods.',
      'If WE end a service: the unused part goes to the account as credit. Always give it.',
      'Promotional credit and SLA credits are never refunded in cash.',
    ] },
    { h: 'SLA (sla.html)', items: [
      'Guaranteed uptime 99.9% per month per service.',
      'Below 99.9%: credit of 10% of the monthly fee; below 99%: 25%; below 95%: 50% (maximum 50% per month).',
      'The customer asks for the credit within 14 days of the end of the month, with service ID and time of the outage.',
      'We reply within 5 business days, after checking monitoring.',
      'Not covered: maintenance announced at least 48 hours in advance, customer-side problems, suspensions for unpaid invoices or abuse.',
    ] },
    { h: 'Payments and activation', items: [
      'Methods: card, PayPal, SEPA bank transfer, crypto through NOWPayments.',
      'Payments top up the credit; bank transfers count when we receive them, crypto when the network confirms.',
      'A VPS is ready after the customer completes its setup in the client area.',
      'We may ask for identity or billing confirmation before activating an unusual order.',
    ] },
    { h: 'Right now (updated 06/12/2026)', items: [
      'All HDD services (VPS Storage) end on 2 January 2027. Announced by email on 6 December.',
      'There is no other HDD node: no migrations or volume replacements. Until 2 January the service works and the data is not touched; after that it is deleted and cannot be recovered.',
      'Services renewing on 2 January simply do not renew: no further charges. Days paid after 2 January go to the account as credit. Cash refunds: no, decided by the owner.',
      'HDD2 node: it was overloaded (RAM full, disks at their limit). RAM upgrade done on 5 December evening; NVMe cache tested and removed on 6 December morning; storage incident on 6 December 7:30–9:30.',
      'Outages and maintenance are on status.carlhost.com: check it before replying and put it in the reply.',
    ] },
  ],

  nodes: {
    start: {
      kicker: 'New ticket', title: 'What ticket are you looking at?',
      text: 'Read the whole message, then pick the closest case. The department and priority chosen by the customer are often wrong: you decide.',
      options: [
        { label: 'Server offline or not booting', hint: 'Unreachable, boot failed, powered off' },
        { label: 'DDoS or filter', hint: 'Attack in progress, filter blocking the site' },
        { label: 'Slow or disk', hint: 'I/O, HDD, performance, kernel errors' },
        { label: 'Network, IP and firewall', hint: 'IPv6, dedicated IP, DNS, traffic' },
        { label: 'Paid, not active', hint: 'Service not delivered' },
        { label: 'Payments and invoices', hint: 'Crypto, PayPal, bank transfer, price' },
        { label: 'Refund or cancellation', hint: 'Wants the money back' },
        { label: 'LES upgrades and codes', hint: 'Free RAM, SSD or core, forgotten code' },
        { label: 'Compensation or SLA', hint: 'Free days for maintenance or outage' },
        { label: 'Account and data', hint: 'Card, email, verification, contacts' },
        { label: 'Before buying', hint: 'Questions, trials, trust' },
        { label: 'Abuse report', hint: 'Spam, phishing, malware, authorities' },
        { label: 'Angry customer', hint: 'Threats, chargebacks, reviews' },
      ],
    },

    scrivere: {
      kicker: 'Method', title: 'How to write a good reply',
      text: 'Customers judge CarlHost by what you write. A short reply is fine; an empty one is not.',
      steps: [
        'Say hello and, if useful, thank them for the details they sent.',
        'Say what you saw or checked ("The node your VPS is on had a disk problem from 7:30 to 9:30").',
        'Say what you did ("We restarted the VPS and it responds now").',
        'Say what happens now and what they must do, if anything ("Restart the VPS from the panel and tell me if you still see the error").',
        'If you do not have the solution yet, say when you will write again, with a time, and keep it.',
        'Sign with your name and "CarlHost Support". No long titles.',
        'Read it again: tone, language, no data of other customers, no promises you cannot keep.',
      ],
      avoid: [
        'Replying only "Done", "fixed" or "Hello," with the signature: the customer does not know what happened and reopens the ticket.',
        'Writing "during today" without a time: if you then do not reply, trust drops.',
        'Pasting the long signature with titles: name and CarlHost Support are enough.',
        'Replying in a hurry without reading everything: many customers send tests and precise questions, answer each one.',
      ],
      case: { fact: 'In a ticket about XFS errors and CPU stalls the first reply was "we have no problem in that node". The customer insisted; the second reply explained the morning\'s disk incident, what had been checked and what to do. The customer calmed down.', lesson: 'A complete reply the first time costs five minutes and saves three messages.' },
      next: [{ label: 'Back to cases' }, { label: 'When to close a ticket' }],
    },

    chiudere: {
      kicker: 'Method', title: 'Departments, priorities and closing',
      text: 'A tidy ticket helps whoever picks it up after you.',
      steps: [
        'Move the ticket to the right department: refunds and payments to [Invoice & Account], technical problems to [Technical Support], compensation to [SLA REQUEST], abuse to [AntiDDoS & Abuse].',
        'Change the priority according to the "Priorities and rules" table, not the one chosen by the customer.',
        'Link the right service to the ticket (service field), so the history stays on the service.',
        'If the customer opens several tickets for the same problem, merge them and reply once.',
        'Write an internal note when you do something the reply does not show (e.g. "added 3 days to the due date").',
        'Close when the customer confirms or after 3 days without a reply. If they reopen, start from the internal note.',
      ],
      avoid: [
        'Closing right after saying no to a refund: the customer reopens with a longer and angrier ticket.',
        'Keeping two priorities with the same meaning in WHMCS (e.g. "Low" and "Bassa"): keep only one.',
      ],
      case: { fact: 'In the real tickets about one High ticket in four was a request for an upgrade, compensation or an account change; several refunds were in Technical Support.', lesson: 'Fixing department and priority shows at once what is really urgent.' },
      next: [{ label: 'Back to cases' }],
    },

    offline: {
      kicker: 'Technical · urgent', title: 'Server offline or not booting',
      text: 'The most important case: every minute counts. Reply first, then check.',
      steps: [
        'Reply at once: "we are checking, I will update you by [time]".',
        'Check that the service is not suspended (unpaid invoice, abuse): if it is, go to the right case.',
        'Check status.carlhost.com and the announcements: is there maintenance or an incident on the node? If so, reply with the link and a time, not just the link.',
        'Open the service in the virtualization panel: status, latest tasks (e.g. "Boot" failing after a few seconds), disk usage.',
        'Try to start it yourself. If the task still fails, check the node (storage, free RAM, logs) or call whoever runs the servers.',
        'When it is back online, write the cause in one sentence and what we did. If it was our fault, remind them they can ask for the SLA credit.',
        'If there are file system errors inside the VPS, suggest a disk check (fsck/xfs_repair) and a backup.',
      ],
      avoid: [
        'Saying "VPS online!" without the cause: the customer wants to know if it will happen again.',
        'Letting the customer reinstall the system during maintenance: they lose data for nothing.',
        'Replying "we have no problem in that node" before really checking.',
      ],
      case: { fact: '5–6 December 2026: maintenance on the HDD2 node was closed on the evening of the 5th with "All VPS are back online", but several VPS stayed stopped or failed "Boot" in 5–6 seconds. About ten tickets in a few hours; some only got "please read status.carlhost.com" or "we\'ll check during today". The stuck VPS were moved to a new node ("online in 15 minutes").', lesson: 'Before announcing "all online" check the VPS one by one. Reply to tickets with cause, what you are doing and a time: the status page link alone is not enough.' },
      next: [{ label: 'Online but very slow' }, { label: 'Asks for compensation for the outage' }],
    },

    ddos: {
      kicker: 'Network', title: 'What is happening?',
      text: 'PletX.net DDoS protection is included on every service. Find out whether there is an attack or the filter is getting in the way.',
      options: [
        { label: 'Under attack', hint: 'Server or game unreachable, players at 0' },
        { label: 'The filter blocks good traffic', hint: 'Strange certificate, check page, SSH dropping' },
      ],
    },
    'ddos-attacco': {
      kicker: 'DDoS · attack', title: 'DDoS attack in progress',
      text: 'The customer is losing users right now: act before writing long explanations.',
      steps: [
        'Reply at once that you are on it.',
        'Check the anti-DDoS panel for the customer\'s IP: attack detected, type (L4/L7), ports hit.',
        'For games (FiveM, Minecraft, Rust…) check that the filter profile for that game and the right port is active.',
        'If the attack exceeds the protection or the filter is not enough, hand the case over to whoever runs the network right away.',
        'When it is solved, explain what was changed and what to do if it happens again (open a ticket with time and port).',
      ],
      avoid: ['Replying only "AntiDDoS fixed": the customer does not know what changed or what to do next time.', 'Asking the customer to change IP as the first solution.'],
      case: { fact: 'A FiveM server with 60 players dropped to 0 during an attack. The filter was fixed quickly, but the reply only said "AntiDDoS fixed".', lesson: 'Fast action: good. Always add one line on what changed.' },
      next: [{ label: 'Asks for compensation' }, { label: 'Another ticket' }],
    },
    'ddos-filtro': {
      kicker: 'DDoS · filter', title: 'The filter blocks legitimate traffic',
      text: 'If there is no attack and the filter breaks the site or SSH, the customer is right: fix it fast.',
      steps: [
        'Check in the anti-DDoS panel whether the L7 (HTTP) filter is active on the IP and whether there were attacks.',
        'If there are no attacks and the filter intercepts HTTPS ("antiddos/flowproxy" certificate or "Authentication required" page), disable the L7 filter on that IP or on ports 80/443.',
        'Check that SSH (port 22) is not being reset; if it is, add an exception.',
        'Tell the customer what you changed and that L3/L4 protection stays active.',
        'If the problem comes from a change of ours (e.g. new L7 protection), warn the rest of the staff: other customers may have the same problem.',
      ],
      avoid: ['Keeping the filter on "to be safe" when it breaks the customer\'s service.'],
      case: { fact: 'November 2026: while Layer 7 protection was being introduced, a customer saw their site replaced by a self-signed filter certificate. The L7 filter was disabled for them and they were told why.', lesson: 'When we change something on the network, expect similar tickets and prepare a shared reply.' },
      next: [{ label: 'Another ticket' }],
    },

    lento: {
      kicker: 'Technical · performance', title: 'Slow, disk or I/O errors',
      text: 'On VPS Storage plans (shared HDD disks) this is the most common topic. It needs a real check and an honest explanation of the limits.',
      steps: [
        'Read the tests they sent (fio, dd, iostat): they are often already precise. If they sent none, ask for one with the command below.',
        'Check the node: load, RAID/array status, internal operations in progress (rebuild, cache, maintenance).',
        'Compare with the plan limits: on shared HDD volumes 40 MB/s and 100 IOPS sustained, with bursts up to 80 MB/s and 200 IOPS. These are maximums, not guaranteed values.',
        'If the node had an incident, say so with time and cause: XFS errors and "rcu stall" inside the VPS are often I/O paused on the host.',
        'If performance stays below the limits, hand the case to whoever runs storage. No moves for HDD volumes: there is no other HDD node and the service ends on 2 January 2027. Remind them and suggest a backup.',
        'Get back to the customer with an update by the promised time, even if it is not solved yet.',
      ],
      avoid: [
        'Denying the problem before looking at the node.',
        'Promising speeds the plan does not guarantee.',
        'Closing the ticket while the customer is still sending tests.',
      ],
      case: { fact: 'December 2026, HDD2 node: RAM full and swapping, both disks at about 180 IOPS each at 80–99% utilisation. RAM upgrade on 5 December evening, NVMe cache tested and removed on the 6th in the morning, storage incident on the 6th from 7:30 to 9:30. The best replies of 5–6 December explained the node with numbers and times, answered every question of the customer and gave the fio command to repeat the test.', lesson: 'With many customers on the same node, explain what is happening on the node with numbers and times: technical customers calm down when they see data.' },
      next: [{ label: 'Asks for compensation' }, { label: 'Wants a refund' }],
    },

    rete: {
      kicker: 'Technical · network', title: 'Network, IP, firewall and traffic',
      text: 'Requests for IPv6, dedicated IPs, reverse DNS, firewall and traffic limits. Usually not urgent, but the reply must be precise.',
      steps: [
        'Open the service and the product page: what does the plan include (dedicated IPv4, IPv6, monthly traffic)?',
        'IPv6: if the plan includes it, assign it from the panel and send address, gateway and prefix. If not, say so clearly and note the request for the owner (many requests = a signal for the price list).',
        'Reverse DNS (PTR): set it only for the customer\'s IPs and with a hostname that already points to that IP.',
        'Firewall: explain whether it is managed from the panel or from the operating system; do not disable DDoS protection to "open" ports.',
        'Traffic: compare the limit in the panel with the product in WHMCS. If the panel changed for no reason, fix it and explain.',
      ],
      avoid: ['Promising IPv6 or extra IPs on plans that do not include them without asking the owner.', 'Replying only "fixed" to a change in limits: the customer wants to know if it was a mistake or a new rule.'],
      case: { fact: 'IPv6 requests were the most frequent in this category, especially on Storage plans. A customer saw traffic go from unlimited to 5 TB in the panel without notice; it was fixed with a "fixed".', lesson: 'If a limit changed by mistake, say so: otherwise the customer suspects a hidden change of terms.' },
      next: [{ label: 'It is a DDoS filter problem' }, { label: 'Another ticket' }],
    },

    attivazione: {
      kicker: 'Orders', title: 'Paid but the service is not active',
      text: 'The customer spent money and has nothing in hand: this is when trust is lost fastest.',
      steps: [
        'In WHMCS open the customer: is the invoice paid? Is the order "Pending" or stuck at the fraud check?',
        'If the invoice does not show as paid, go to the "Payments" case and ask for proof of payment.',
        'If it is paid but the order is stuck: accept it (Accept Order) and run the module create, or create it by hand.',
        'For VPS: remind the customer they must complete the setup in the client area (operating system, hostname).',
        'If delivery takes time (e.g. VDS or custom servers), give a precise time, not "during today".',
        'When it is active, confirm with the steps to log in.',
      ],
      avoid: ['Writing "your server will be ready during today" without a time and without checking where the order is stuck.'],
      case: { fact: 'Several customers waited a day or more after paying and opened multiple tickets ("no VPS?", "long delay in deployment").', lesson: 'Check Pending orders every morning: an order accepted earlier prevents the ticket.' },
      next: [{ label: 'The payment does not show' }, { label: 'Another ticket' }],
    },

    pagamenti: {
      kicker: 'Payments', title: 'What is the payment problem?',
      text: 'First of all ask for proof: transaction ID, PayPal notification or bank transfer PDF.',
      options: [
        { label: 'Crypto not recorded', hint: 'NOWPayments, USDT, small remainder' },
        { label: 'PayPal double or no order', hint: 'Two charges, no order' },
        { label: 'Bank transfer not arrived', hint: 'Invoice still Unpaid' },
        { label: 'Different price or renewal', hint: 'Renewal costs more than expected' },
        { label: 'Wants another method', hint: 'Alipay, PayPal, how to pay' },
      ],
    },
    'pag-crypto': {
      kicker: 'Payments · crypto', title: 'Crypto payment not recorded',
      text: 'With NOWPayments a slightly lower amount sometimes arrives (fees, exchange rate) and the invoice stays open for a few cents.',
      steps: [
        'Ask for the transaction ID (TXID) and the network used (e.g. BSC, TRON).',
        'Find the payment in the NOWPayments dashboard: status (confirmed, partially_paid, expired) and amount received.',
        'If it is "partially_paid" by a few cents, add the difference as credit or mark the invoice paid with an internal note.',
        'If the customer paid twice to cover the remainder, the extra goes to the account as credit: tell them.',
        'If the transaction is not confirmed on the network yet, explain that and say it will update by itself.',
      ],
      avoid: ['Asking them to pay again for a remainder of a few cents.'],
      case: { fact: 'A customer paid in USDT on BSC; €0.03 was left to pay, and to cover it they made a second €5 payment. Both invoices stayed Unpaid.', lesson: 'Small remainders are closed by hand, with an internal note.' },
      next: [{ label: 'Now the service must be activated' }],
    },
    'pag-paypal': {
      kicker: 'Payments · PayPal', title: 'PayPal charged twice or without an order',
      text: 'The customer sees money gone and no order: check it quickly.',
      steps: [
        'Ask for the PayPal notification or transaction ID (not the password, not screenshots of the whole account).',
        'Find the transaction in CarlHost\'s PayPal account and in the WHMCS gateway log (Billing › Gateway Log).',
        'If a charge is a duplicate or has no order: refund it from PayPal or, if the customer prefers, add it as credit.',
        'If one of them is an uncaptured authorization, explain that it will disappear by itself within a few days.',
        'Write an internal note with the transaction IDs and what you did.',
      ],
      avoid: ['Asking for the same proof twice: if you already asked, reread the ticket before replying.'],
      next: [{ label: 'Now the service must be activated' }],
    },
    'pag-bonifico': {
      kicker: 'Payments · bank transfer', title: 'Bank transfer not arrived yet',
      text: 'A SEPA transfer counts when we receive it, usually in 1–2 business days.',
      steps: [
        'Ask for the PDF or receipt of the transfer with date and reference number.',
        'Check the bank statement: if it arrived, record the payment on the invoice in WHMCS.',
        'If it has not arrived yet, explain the timing and say when you will check again.',
        'If they wrote the wrong invoice number in the reference, match the payment by hand.',
      ],
      next: [{ label: 'Now the service must be activated' }],
    },
    'pag-prezzo': {
      kicker: 'Payments · price', title: 'The price or renewal is different',
      text: 'Find out whether it is our mistake (code not applied, wrong price) or a price list change.',
      steps: [
        'Open the service in WHMCS: recurring price, promo code, order date.',
        'If the promo code should also apply to renewals and it is not applied, fix the recurring price.',
        'If the price changed because of a price list change, explain why and since when; the Terms say renewals happen at the price in force.',
        'Exceptions or off-list discounts are decided by the owner: do not promise them.',
      ],
      avoid: ['Changing the price without writing it in the internal note.'],
      next: [{ label: 'Forgot a discount code' }],
    },
    'pag-metodo': {
      kicker: 'Payments · methods', title: 'Asks for another payment method',
      text: 'We accept card, PayPal, SEPA bank transfer and crypto through NOWPayments.',
      steps: [
        'Explain the available methods and where to choose them (on the invoice, "Payment method" menu).',
        'For methods we do not have (e.g. Alipay): suggest crypto or card, do not promise to add it.',
        'If card payment fails, ask for the error they see and suggest PayPal.',
      ],
      next: [{ label: 'Another ticket' }],
    },

    rimborso: {
      kicker: 'Refunds', title: 'What is the customer\'s situation?',
      text: 'Check in WHMCS the date and time of the payment and the order date. The rules are in Terms §12 and §13.',
      options: [
        { label: 'Paid less than 24 hours ago', hint: 'Refund always possible' },
        { label: 'We are ending the service', hint: 'HDD services end on 2/1/2027' },
        { label: 'EU consumer within 14 days', hint: 'Withdrawal: pro rata' },
        { label: 'Over 24 hours, no exception', hint: 'Not entitled to a refund' },
      ],
    },
    'rimb-24h': {
      kicker: 'Refund · 24 hours', title: 'Payment less than 24 hours ago',
      text: 'The Terms provide for it: refund with the same method, when possible.',
      steps: [
        'Check the payment time (not the order time) and that the ticket arrived within 24 hours.',
        'Cancel the service and the invoice in WHMCS.',
        'Refund from the gateway (PayPal, card) or, if that is not possible (e.g. crypto), agree with the customer how.',
        'Write amount, method and date of the refund in the internal note.',
      ],
      next: [{ label: 'Another ticket' }],
    },
    'rimb-chiuso': {
      kicker: 'Refund · service ended by us', title: 'We are ending the service',
      text: 'Current case: all HDD services (VPS Storage) end on 2 January 2027 (email of 6 December). Terms §13: if we end a service, the unused part of the period goes to the account as credit. The owner decided: credit yes, cash refunds no.',
      steps: [
        'Check the service\'s next due date. If it is 2 January, the service simply does not renew: no charge, nothing to credit.',
        'If the due date is after 2 January, count the days from 2 January to the due date and add them as credit (Clients › Add Credit) with the description "HDD closure 02/01/2027".',
        'Remember: until 2 January the service works and we do not touch the data; after that it is deleted and cannot be recovered. No migrations: there is no other HDD node.',
        'Suggest a backup before 2 January and, if they need space, the VPS plans on carlhost.com/vps (or a dedicated server for guaranteed performance).',
        'If the customer wants money back, quotes withdrawal or consumer law, or threatens a chargeback: hand the case to the owner and do not reply on your own.',
      ],
      avoid: [
        'Replying only "not possible, you agreed to this at the time of purchase": always say what they get (the credit) and quote section 13 of the Terms.',
        'Threats like "any further tickets will be ignored", "legal action" or "we will suspend your account": only the owner decides and writes those.',
        'Promising migrations or extensions after 2 January.',
      ],
      case: { fact: '6 December 2026: after the email about the end of HDD services, many refund requests arrived. Replies that explained the date, backup, credit for the remaining days and alternatives closed the case; curt ones ("refund not possible, further tickets will be ignored") led to new, longer tickets with chargeback threats.', lesson: 'Same decision, different tone: explain what the customer gets and leave the hard replies to the owner.' },
      next: [{ label: 'The customer threatens chargebacks or reviews' }],
    },
    'rimb-recesso': {
      kicker: 'Refund · withdrawal', title: 'EU consumer within 14 days',
      text: 'Terms §12: an EU consumer can withdraw within 14 days of the order without a reason. We refund what was paid minus the days already used.',
      steps: [
        'Check that they are a consumer (not a company with a VAT number) with an address in the EU, and that less than 14 days have passed since the order.',
        'Compute: amount paid − (amount / days in the period × days used).',
        'Cancel the service and refund with the same payment method.',
        'If you are unsure who counts as a consumer, ask the owner.',
      ],
      next: [{ label: 'Another ticket' }],
    },
    'rimb-no': {
      kicker: 'Refund · no', title: 'Refund not due',
      text: 'You can say no, but kindly and with the rule in hand. And offering what can be done.',
      steps: [
        'Check that there is no problem of ours behind it (outages, performance below the limits): in that case the SLA applies.',
        'Reply quoting section 13 of the Terms.',
        'Offer the alternatives: cancellation at the end of the period, plan change (pay only the difference), SLA credit if there were outages.',
        'If the customer insists with new arguments, hand the case to the owner instead of repeating the no.',
      ],
      avoid: ['A curt tone or threats ("any further waste of time…").', 'Inventing rules that are not in the Terms.'],
      next: [{ label: 'There were outages: SLA credit' }, { label: 'The customer gets angry' }],
    },

    promo: {
      kicker: 'Promotions', title: 'LES upgrades and discount codes',
      text: 'Many customers come from LowEndSpirit / LowEndTalk with the LES promotion: free upgrade (+RAM, +SSD or +1 core) and a discount code.',
      steps: [
        'Check in WHMCS that the order is paid and that the service is eligible for the promotion (conditions in the official LES post).',
        'If the customer asks whether a LET account counts instead of LES, follow the post\'s conditions; when in doubt ask the owner.',
        'Apply the upgrade in the virtualization panel (RAM, disk or cores) and write it in the internal note with "LES".',
        'Ask the customer to restart the VPS from the panel (not from inside the system) so the upgrade shows; for disk the file system must also be extended.',
        'Code forgotten at checkout: apply the discount to the recurring price from the next renewal and tell them.',
      ],
      avoid: ['Replying only "done": the customer does not know they must restart and reopens the ticket.', 'Giving upgrades outside the promotion without writing it in the internal note.'],
      case: { fact: '"LES" requests were the single most frequent item in Technical Support. Almost always the "done" reply was followed by a second "please reboot" message.', lesson: 'Put the restart instruction in the first reply.' },
      next: [{ label: 'Another ticket' }],
    },

    compenso: {
      kicker: 'Compensation', title: 'Where does the request come from?',
      text: 'Two different cases: compensation we announced (e.g. free days for maintenance) or an SLA credit for an outage.',
      options: [
        { label: 'Compensation we announced', hint: '"As mentioned in your email…", e.g. 3 days' },
        { label: 'SLA credit for an outage', hint: 'Uptime below 99.9%' },
      ],
    },
    'comp-annunciato': {
      kicker: 'Announced compensation', title: 'Compensation for maintenance',
      text: 'If we promised it in an email, it goes to everyone who asks and was on the affected node.',
      steps: [
        'Check that the service was on the node of the announced maintenance.',
        'Move the due date (Next Due Date) forward by the announced number of days.',
        'Internal note: "Maintenance compensation [node]: +[days] days".',
        'Reply with the new due date.',
        'If many identical tickets arrive, consider applying the compensation to all services on the node and sending one email.',
      ],
      avoid: ['Replying only "done": the customer does not know what changed.'],
      case: { fact: 'After the 3-day compensation for the HDD node maintenance was announced, about 50 almost identical tickets arrived in a few days.', lesson: 'If the compensation is for everyone, apply it to everyone automatically: you save dozens of tickets.' },
      next: [{ label: 'Another ticket' }],
    },
    'comp-sla': {
      kicker: 'SLA credit', title: 'SLA credit request',
      text: 'The SLA gives a credit on the monthly fee of the service if the month\'s uptime falls below 99.9%.',
      steps: [
        'Check that the request arrives within 14 days of the end of the month of the outage, with service ID and time.',
        'Verify the outage in monitoring and compute the month\'s uptime.',
        'Exclude cases not covered: maintenance announced 48 hours earlier, customer-side problems, suspensions for unpaid invoices or abuse.',
        'Credit: 10% of the fee between 99% and 99.9%; 25% between 95% and 99%; 50% below 95% (maximum 50%).',
        'Add the credit to the account and reply within 5 business days.',
      ],
      avoid: ['Giving credits "by eye" without checking monitoring.', 'Paying SLA credits in cash: they are only given as credit.'],
      next: [{ label: 'Another ticket' }],
    },

    account: {
      kicker: 'Account', title: 'Card, email, verification and data',
      text: 'Simple requests, but they touch personal data and access: first of all check who is writing.',
      steps: [
        'Check that the ticket comes from the email registered on the account (or an authorized contact). If not, ask them to write from that email.',
        'Remove a card or saved method: Clients › [customer] › Pay Methods › delete. Remember that without a saved method automatic renewal does not run.',
        'Email change: only when requested from the current email; if the customer no longer has access, ask for identity verification (e.g. latest invoices, billing details) and decide with the owner.',
        'Verification email not arriving: check the WHMCS email log, resend it, suggest checking spam; if needed, verify the email by hand.',
        'Transferring the account or a service to someone else: both people must request it.',
      ],
      avoid: ['Changing email or data at the request of someone writing from another email without verification.', 'Writing full card or document data in the ticket.'],
      next: [{ label: 'Another ticket' }],
    },

    prevendita: {
      kicker: 'Pre-sales', title: 'Questions before buying',
      text: 'Someone asking before buying is almost a customer. Precise, fast answers are worth a sale.',
      steps: [
        'Answer every question, in the order they asked.',
        'Useful facts: CarlHost is an Italian provider, AS218093, datacenter in Frankfurt (Germany), data under GDPR, PletX.net DDoS protection included, 99.9% SLA.',
        'Documents: Terms, SLA, AUP, Privacy and DPA (data processing agreement) are on carlhost.com.',
        'If they ask for a trial: game servers have a free 3-day trial; for anything else the owner decides.',
        'For custom offers or price questions, hand over to commerciale.carlhost.com or the owner.',
        'If they ask about other providers, talk about CarlHost: our facts, never judgements on others.',
      ],
      avoid: ['Speaking badly of other providers.', 'Promising performance or prices not on the price list.'],
      case: { fact: 'Before buying, a prospect asked whether CarlHost had ties with another provider in the same market. The reply was short and clear: no ties, infrastructure in Germany, independent management.', lesson: 'Answer trust questions with verifiable facts.' },
      next: [{ label: 'Another ticket' }],
    },

    abuso: {
      kicker: 'Abuse', title: 'Abuse report or request from the authorities',
      text: 'Follow the internal abuse procedure (docs/abuse-procedure.md in the website repository). Here only the first steps.',
      steps: [
        'Confirm receipt to the reporter (mandatory for DSA reports).',
        'Set the priority: Urgent (child sexual abuse material, attacks in progress, active phishing, malware C2, threats, orders from authorities) = act at once; High (malware, mass spam, brute force) = within 24 hours; Normal (copyright, disputed content) = within 72 hours.',
        'Find the service and customer that had that IP at the time of the events, not today.',
        'Save the report, logs and actions with date and time. Never download or open illegal material.',
        'Suspensions and replies to authorities are authorized by the owner.',
      ],
      avoid: ['Forwarding the reporter\'s personal data to the customer.', 'Warning the customer before hearing from the authorities, in child sexual abuse material cases.'],
      next: [{ label: 'Another ticket' }],
    },

    difficile: {
      kicker: 'Difficult customers', title: 'Angry or threatening customer',
      text: 'Chargeback threats, negative reviews, forum posts or "legal reviews". The more the customer raises the tone, the calmer and more precise the reply must be.',
      steps: [
        'Reread the customer\'s whole history and tickets before replying.',
        'Separate facts from emotions: what is the concrete request?',
        'Check whether they are right, even partly (outages, wrong replies of ours, rules we did not follow). If so, admit it.',
        'Reply once, point by point, quoting the Terms or SLA. Offer what the rules allow.',
        'If they mention laws, lawyers, chargebacks or public forums, hand the case to the owner before replying again.',
        'Do not close the ticket to end the discussion.',
      ],
      avoid: [
        'Phrases like "any further waste of time will not receive a response": they end up in screenshots on forums.',
        'Replying in the heat of the moment, or answering each customer message with a harsher one.',
        'Arguing in the ticket about who is right: bring facts and rules.',
      ],
      case: { fact: '6 December 2026: an HDD customer who had been told "not possible; you agreed to this at the time of purchase. Any further waste of time will not receive a response" opened a new ticket with a day-by-day timeline of the outages, the Terms quoted and the question "how many days was it actually usable?". Others threatened chargebacks.', lesson: 'A polite reply with the right rule closes the case; a curt reply reopens it, bigger. Replies to threats and chargebacks are given by the owner.' },
      next: [{ label: 'It is a service we are ending' }, { label: 'Refund not due' }],
    },
  },
};
