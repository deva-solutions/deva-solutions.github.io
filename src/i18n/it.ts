import type { Dict } from './types';

export const it: Dict = {
  meta: {
    title: 'DEVA · Dati estratti. Dati verificati.',
    description:
      'DEVA trasforma i documenti degli uffici pubblici in dati verificati: estrazione automatica, validazione con regole e controllo umano. In sede, anche senza rete.',
    ogLocale: 'it_IT',
  },
  nav: {
    platform: 'Piattaforma',
    configs: 'Configurazioni',
    security: 'Sicurezza',
    team: 'Team',
    cta: 'Richiedi un pilota',
    menu: 'Apri il menu',
    close: 'Chiudi il menu',
    switchTo: 'EN',
    switchLabel: 'English version',
  },
  hero: {
    eyebrow: 'Estrazione · Validazione · Qualità del dato',
    titleA: 'Dati estratti.',
    titleB: 'Dati verificati.',
    sub: 'Il software che trasforma i documenti dei vostri uffici in dati di cui fidarsi. In sede, senza rete, con l’operatore che decide.',
    cta: 'Richiedi un pilota',
    metricsLabel: 'Risultati del prototipo',
  },
  metrics: [
    { value: '98,6%', label: 'accuratezza di estrazione', note: 'Campi corretti in elenchi di prova a 300 DPI. F1 100% sulle righe: nessuna persona o veicolo mancante.' },
    { value: '~6 s', label: 'per pagina', note: 'In media, su una workstation in sede con scheda grafica consumer.' },
    { value: '0 errori', label: 'su ~7.000 campi', note: 'Test su 13 documenti reali.' },
  ],
  problem: {
    kicker: 'Il problema',
    title: 'Ogni giorno, ore spese a ricopiare documenti.',
    body: 'Molti uffici ricevono documenti in PDF o su carta e devono riportarne i dati a mano nei propri sistemi prima di poterli controllare. È un lavoro lento, ripetitivo e soggetto a errori: proprio dove il dato dovrebbe essere più affidabile.',
    points: [
      { title: 'Tempo perso', body: 'Ore di lavoro dato per dato, con i controlli che aspettano la fine della trascrizione.' },
      { title: 'Errori invisibili', body: 'Un numero sbagliato o un codice invertito passano inosservati e costano verifiche e correzioni.' },
      { title: 'Sistemi inutilizzati', body: 'Se inserire i dati costa troppo, gli strumenti di analisi restano vuoti.' },
    ],
    quote: '«Non usiamo il sistema perché l’inserimento dei dati impiega troppo tempo.»',
    quoteBy: 'Un operatore',
  },
  platform: {
    kicker: 'Piattaforma',
    title: 'Dal documento al dato verificato, in cinque passi.',
    lead: 'DEVA non si limita a leggere i documenti: ogni dato estratto viene controllato prima di entrare nei vostri sistemi.',
    steps: [
      { n: '01', title: 'Ingresso', body: 'PDF, scansioni o immagini, così come arrivano in ufficio.' },
      { n: '02', title: 'Estrazione', body: 'Un modello di IA aperto e sostituibile legge i campi del documento.' },
      { n: '03', title: 'Validazione', body: 'Regole configurabili e confronto con gli archivi esistenti segnalano ciò che non torna.' },
      { n: '04', title: 'Controllo umano', body: 'L’operatore rivede i casi segnalati e conferma. L’ultima parola è sempre sua.' },
      { n: '05', title: 'Dato verificato', body: 'I dati confermati entrano nel database o nel gestionale dell’ufficio.' },
    ],
    extra: 'Sui dati verificati: analisi delle anomalie e incroci tra documenti.',
  },
  configs: {
    kicker: 'Configurazioni',
    title: 'Un solo software, tre configurazioni.',
    lead: 'Cambia solo dove gira il modello che legge i documenti. Il resto è identico.',
    items: [
      {
        name: 'Sicura',
        where: 'Due macchine in sede, senza rete',
        who: 'Per dati riservati e di polizia',
        body: 'Una macchina principale e una di riserva: il lavoro non si ferma e i dati non lasciano mai l’ufficio.',
      },
      {
        name: 'Compatta',
        where: 'Una macchina in sede',
        who: 'Per uffici minori ed enti che vogliono i dati in casa',
        body: 'Un computer di fascia media, senza server da gestire.',
      },
      {
        name: 'Cloud europeo',
        where: 'Server nell’Unione europea',
        who: 'Per enti senza requisiti di isolamento',
        body: 'Nessun hardware da installare. Prima di partire: accordo sul trattamento dei dati e nessuna conservazione.',
      },
    ],
    commonTitle: 'In tutte le configurazioni',
    common: ['Stessa interfaccia', 'Regole configurabili per ogni ufficio', 'Controllo umano su ogni dato'],
  },
  security: {
    kicker: 'Sicurezza',
    title: 'I vostri dati restano vostri.',
    lead: 'DEVA è pensato per uffici che non possono permettersi fughe di dati né dipendenze esterne.',
    points: [
      { title: 'IA locale', body: 'Nelle configurazioni in sede il modello gira sulle vostre macchine, senza accesso alla rete.' },
      { title: 'Supervisione umana', body: 'Ogni dato incerto passa dall’operatore: il software propone, la persona decide.' },
      { title: 'Autonomia operativa', body: 'Nelle configurazioni in sede nessun servizio esterno da cui dipendere: il controllo funziona anche offline.' },
      { title: 'Regole trasparenti', body: 'Le regole di validazione sono visibili e si configurano per ogni ufficio.' },
    ],
    standardsLabel: 'Progettato secondo',
    standards: ['GDPR', 'AI Act', 'NIST AI 100-1', 'NIST AI 600-1'],
  },
  results: {
    kicker: 'Risultati',
    title: 'Il prototipo, misurato.',
    lead: 'Abbiamo testato il prototipo su documenti reali e di prova, con dati di riferimento verificati a mano.',
    disclaimer: 'Risultati del prototipo in condizioni di test. Le prestazioni dipendono dal tipo e dalla qualità dei documenti.',
  },
  audiences: {
    kicker: 'Per chi',
    title: 'Per gli uffici che controllano documenti ogni giorno.',
    lead: 'Cambiano i documenti e le regole, non il metodo.',
    docLabel: 'Documenti',
    checkLabel: 'Controllo',
    items: [
      { title: 'Forze dell’ordine', doc: 'Elenchi di passeggeri, veicoli e carichi.', check: 'Dati anagrafici coerenti, incroci con le banche dati, anomalie in evidenza.' },
      { title: 'Enti bilaterali', doc: 'Domande di prestazione, attestati, documentazione delle imprese.', check: 'Requisiti verificati, campi obbligatori completi, importi coerenti.' },
      { title: 'Comuni', doc: 'Istanze, autocertificazioni, pratiche allegate.', check: 'Dati coerenti con gli archivi, scadenze e duplicati segnalati.' },
      { title: 'Controllo cantieri', doc: 'Notifiche, elenchi di imprese e lavoratori, attestati.', check: 'Documentazione completa, nominativi e scadenze verificati.' },
    ],
  },
  team: {
    kicker: 'Team',
    title: 'Chi c’è dietro DEVA',
    members: [
      { name: 'Gabriele Vianello', initials: 'GV', role: 'Co-Founder & CEO', focus: 'Modelli di IA, analisi documentale e data engineering.' },
      { name: 'Luca Marcianesi', initials: 'LM', role: 'Co-Founder & CTO', focus: 'Sicurezza dei dati, isolamento dell’infrastruttura IA, conformità NIST e GDPR.' },
      { name: 'Rania Zouaghi', initials: 'RZ', role: 'Co-Founder & Head of Customer Success', focus: 'Automazione e manutenzione predittiva.' },
    ],
  },
  contact: {
    kicker: 'Contatti',
    title: 'Avviamo un pilota.',
    body: 'Stiamo cercando i primi uffici con cui lavorare: accesso prioritario al software, supporto dedicato e condizioni riservate ai primi clienti.',
    cta: 'Scrivici',
    subject: 'Richiesta pilota DEVA',
    emailLabel: 'Oppure scrivi a',
  },
  footer: {
    rights: 'Tutti i diritti riservati.',
    tagline: 'Dati estratti. Dati verificati.',
  },
};
