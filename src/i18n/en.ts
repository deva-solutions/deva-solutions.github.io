import type { Dict } from './types';

export const en: Dict = {
  meta: {
    title: 'DEVA · Extracted data. Verified data.',
    description:
      'DEVA turns public-office documents into verified data: automatic extraction, rule-based validation and human review. On premises, even offline.',
    ogLocale: 'en_GB',
  },
  nav: {
    platform: 'Platform',
    modes: 'Reading',
    configs: 'Deployments',
    security: 'Security',
    team: 'Team',
    cta: 'Request a pilot',
    menu: 'Open menu',
    close: 'Close menu',
    switchTo: 'IT',
    switchLabel: 'Versione italiana',
  },
  hero: {
    eyebrow: 'Extraction · Validation · Data quality',
    titleA: 'Extracted data.',
    titleB: 'Verified data.',
    sub: 'Software that turns your office’s documents into data you can trust. On premises, offline, with the operator in charge.',
    cta: 'Request a pilot',
    metricsLabel: 'Prototype results',
  },
  metrics: [
    { value: 'over 98%', label: 'correct fields on known formats', note: 'Across 20 multi-page test lists at 300 DPI, over 10,000 fields: 98.4% with Fast reading, 99% with Adaptive.' },
    { value: '8-12 s', label: 'per page', note: 'Average over 93 pages: ~8 s with Fast reading, ~12 s with Adaptive, on an on-site workstation with a consumer graphics card.' },
    { value: '1,800', label: 'rows found out of 1,800, Adaptive reading', note: 'People, vehicles and trucks in 26 test lists, 6 of them in unseen formats: no row missed with Adaptive reading.' },
  ],
  problem: {
    kicker: 'The problem',
    title: 'Hours lost every day retyping documents.',
    body: 'Many offices receive documents as PDFs or on paper and must copy their data by hand into their own systems before they can check it. The work is slow, repetitive and error-prone — exactly where data should be most reliable.',
    points: [
      { title: 'Lost time', body: 'Hours of field-by-field typing, with checks waiting until transcription ends.' },
      { title: 'Invisible errors', body: 'A wrong digit or a swapped code goes unnoticed and costs rework later.' },
      { title: 'Unused systems', body: 'When entering data costs too much, analysis tools stay empty.' },
    ],
    quote: '“We don’t use the system because entering the data takes too long.”',
    quoteBy: 'An operator',
  },
  platform: {
    kicker: 'Platform',
    title: 'From document to verified data, in five steps.',
    lead: 'DEVA doesn’t just read documents: every extracted value is checked before it reaches your systems.',
    steps: [
      { n: '01', title: 'Input', body: 'PDFs, scans or images, just as they reach the office.' },
      { n: '02', title: 'Extraction', body: 'An open, replaceable AI model reads the document’s fields.' },
      { n: '03', title: 'Validation', body: 'Configurable rules and cross-checks against existing records flag what doesn’t add up.' },
      { n: '04', title: 'Human review', body: 'The operator reviews flagged cases and confirms. The final word is always theirs.' },
      { n: '05', title: 'Verified data', body: 'Confirmed data flows into the office’s database or management system.' },
    ],
    extra: 'On verified data: anomaly analysis and cross-document checks.',
  },
  modes: {
    kicker: 'Reading',
    title: 'One DEVA, two ways of reading.',
    lead: 'Choose according to the documents your office receives. Interface, checks and archive stay the same.',
    items: [
      {
        name: 'Fast',
        when: 'For offices that always receive the same forms',
        body: 'Designed for large volumes of documents in a known format.',
        stats: [
          { value: '98.4%', label: 'correct fields on known formats' },
          { value: '~8 s', label: 'per page' },
        ],
      },
      {
        name: 'Adaptive',
        when: 'For offices that receive documents from many sources',
        body: 'Designed for layouts that change from one sender to the next, even ones never seen before.',
        stats: [
          { value: '99%', label: 'correct fields on known formats' },
          { value: '97%', label: 'correct fields on unseen formats' },
          { value: '~12 s', label: 'per page' },
        ],
      },
    ],
    note: 'Prototype measured on premises, on a workstation with a consumer graphics card. Accuracy on the fields of the rows found: 20 test lists for known formats, 6 for unseen ones.',
  },
  configs: {
    kicker: 'Deployments',
    title: 'One software, three deployments.',
    lead: 'Only where the document-reading model runs changes. Everything else is the same.',
    items: [
      {
        name: 'Secure',
        where: 'Two on-site machines, offline',
        who: 'For confidential and law-enforcement data',
        body: 'A primary machine and a standby: work never stops and data never leaves the office.',
      },
      {
        name: 'Compact',
        where: 'One on-site machine',
        who: 'For smaller offices and bodies that keep data in-house',
        body: 'A mid-range computer, no server to manage.',
      },
      {
        name: 'European cloud',
        where: 'Servers within the European Union',
        who: 'For bodies without isolation requirements',
        body: 'No hardware to install. Before starting: a data processing agreement and no data retention.',
      },
    ],
    commonTitle: 'In every deployment',
    common: ['Same interface', 'Rules configured per office', 'Human review of every value'],
  },
  security: {
    kicker: 'Security',
    title: 'Your data stays yours.',
    lead: 'DEVA is built for offices that cannot afford data leaks or external dependencies.',
    points: [
      { title: 'Local AI', body: 'In on-site deployments the model runs on your machines, with no network access.' },
      { title: 'Human oversight', body: 'Every uncertain value goes through the operator: the software suggests, the person decides.' },
      { title: 'Operational autonomy', body: 'In on-site deployments there is no external service to depend on: checks keep working offline.' },
      { title: 'Transparent rules', body: 'Validation rules are visible and configured for each office.' },
    ],
    standardsLabel: 'Designed in line with',
    standards: ['GDPR', 'AI Act', 'NIST AI 100-1', 'NIST AI 600-1'],
  },
  results: {
    kicker: 'Results',
    title: 'The prototype, measured.',
    lead: 'We tested the prototype on test documents, comparing every field with the reference data.',
    disclaimer: 'Prototype results under test conditions. Performance depends on document type and quality.',
  },
  audiences: {
    kicker: 'Who it’s for',
    title: 'For offices that check documents every day.',
    lead: 'The documents and rules change; the method doesn’t.',
    docLabel: 'Documents',
    checkLabel: 'Checks',
    items: [
      { title: 'Law enforcement', doc: 'Passenger, vehicle and cargo lists.', check: 'Consistent personal data, database cross-checks, anomalies highlighted.' },
      { title: 'Bilateral bodies', doc: 'Benefit applications, certificates, company paperwork.', check: 'Requirements verified, mandatory fields complete, amounts consistent.' },
      { title: 'Municipalities', doc: 'Applications, self-declarations, attached files.', check: 'Data consistent with records, deadlines and duplicates flagged.' },
      { title: 'Construction-site inspection', doc: 'Notifications, lists of contractors and workers, certificates.', check: 'Complete paperwork, names and expiry dates verified.' },
    ],
  },
  team: {
    kicker: 'Team',
    title: 'The people behind DEVA',
    members: [
      { name: 'Gabriele Vianello', initials: 'GV', role: 'Co-Founder & CEO', focus: 'AI models, document analysis and data engineering.' },
      { name: 'Luca Marcianesi', initials: 'LM', role: 'Co-Founder & CTO', focus: 'Data security, AI infrastructure isolation, NIST and GDPR compliance.' },
      { name: 'Rania Zouaghi', initials: 'RZ', role: 'Co-Founder & Head of Customer Success', focus: 'Automation and predictive maintenance.' },
    ],
  },
  contact: {
    kicker: 'Contact',
    title: 'Let’s start a pilot.',
    body: 'We are looking for our first partner offices: priority access to the software, dedicated support and early-adopter terms.',
    cta: 'Write to us',
    subject: 'DEVA pilot request',
    emailLabel: 'Or email',
  },
  footer: {
    rights: 'All rights reserved.',
    status: 'DEVA is a project in the process of being incorporated.',
    tagline: 'Extracted data. Verified data.',
  },
};
