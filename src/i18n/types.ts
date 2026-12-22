export type Lang = 'it' | 'en';

export interface Metric { value: string; label: string; note: string }
export interface Step { n: string; title: string; body: string }
export interface ConfigItem { name: string; where: string; who: string; body: string }
export interface Stat { value: string; label: string }
export interface Mode { name: string; when: string; body: string; stats: Stat[] }
export interface PrivacySection { title: string; body: string[] }
export interface Point { title: string; body: string }
export interface Audience { title: string; doc: string; check: string }
export interface Member { name: string; initials: string; role: string; focus: string; linkedin?: string }

export interface Dict {
  meta: { title: string; description: string; ogLocale: string };
  nav: { platform: string; modes: string; configs: string; security: string; team: string; cta: string; menu: string; close: string; switchTo: string; switchLabel: string; toLight: string; toDark: string };
  hero: { eyebrow: string; titleA: string; titleB: string; sub: string; cta: string; metricsLabel: string };
  metrics: Metric[];
  problem: { kicker: string; title: string; body: string; points: Point[]; quote: string; quoteBy: string };
  platform: { kicker: string; title: string; lead: string; steps: Step[]; extra: string };
  modes: { kicker: string; title: string; lead: string; items: Mode[]; note: string };
  configs: { kicker: string; title: string; lead: string; items: ConfigItem[]; commonTitle: string; common: string[] };
  security: { kicker: string; title: string; lead: string; points: Point[]; standardsLabel: string; standards: string[] };
  results: { kicker: string; title: string; lead: string; disclaimer: string };
  audiences: { kicker: string; title: string; lead: string; docLabel: string; checkLabel: string; items: Audience[] };
  team: { kicker: string; title: string; members: Member[] };
  contact: { kicker: string; title: string; body: string; cta: string; subject: string; emailLabel: string; privacy: string };
  footer: { rights: string; status: string; tagline: string; privacy: string };
  privacy: { metaTitle: string; metaDescription: string; kicker: string; title: string; updated: string; intro: string; sections: PrivacySection[] };
}
