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
    modes: 'Lettura',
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
    { value: 'oltre 98%', label: 'campi corretti su formati noti', note: 'Su 20 elenchi di prova multipagina a 300 DPI, oltre 10.000 campi: 98,4% con la lettura Rapida, 99% con l’Adattiva.' },
    { value: '8-12 s', label: 'per pagina', note: 'In media su 93 pagine: ~8 s con la lettura Rapida, ~12 s con l’Adattiva, su una workstation in sede con scheda grafica consumer.' },
    { value: '1.800', label: 'righe trovate su 1.800, lettura Adattiva', note: 'Persone, veicoli e mezzi in 26 elenchi di prova, 6 dei quali con formati mai visti: nessuna riga persa con la lettura Adattiva.' },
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
  modes: {
    kicker: 'Lettura',
    title: 'Un solo DEVA, due modi di leggere.',
    lead: 'Si sceglie in base ai documenti che arrivano in ufficio. Interfaccia, controlli e archivio restano gli stessi.',
    items: [
      {
        name: 'Rapida',
        when: 'Per chi riceve sempre gli stessi moduli',
        body: 'Pensata per grandi volumi di documenti con un formato noto.',
        stats: [
          { value: '98,4%', label: 'campi corretti su formati noti' },
          { value: '~8 s', label: 'per pagina' },
        ],
      },
      {
        name: 'Adattiva',
        when: 'Per chi riceve documenti da fonti diverse',
        body: 'Pensata per impaginazioni che cambiano da un mittente all’altro, anche mai viste prima.',
        stats: [
          { value: '99%', label: 'campi corretti su formati noti' },
          { value: '97%', label: 'campi corretti su formati mai visti' },
          { value: '~12 s', label: 'per pagina' },
        ],
      },
    ],
    note: 'Misure del prototipo in sede, su una workstation con scheda grafica consumer. Accuratezza sui campi delle righe trovate: 20 elenchi di prova per i formati noti, 6 per quelli mai visti.',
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
    lead: 'Abbiamo testato il prototipo su documenti di prova, confrontando ogni campo con i dati di riferimento.',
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
    status: 'DEVA è un progetto in fase di costituzione.',
    tagline: 'Dati estratti. Dati verificati.',
  },
};
