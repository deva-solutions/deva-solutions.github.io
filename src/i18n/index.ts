import type { Dict, Lang } from './types';
import { it } from './it';
import { en } from './en';

export type { Dict, Lang } from './types';

export const EMAIL = 'deva.q160@gmail.com';
export const LANGS: Lang[] = ['it', 'en'];

const dicts: Record<Lang, Dict> = { it, en };

export function getDict(lang: Lang): Dict {
  return dicts[lang];
}

/** Localized path: `/` for Italian, `/en/` for English, with optional `#hash`. */
export function path(lang: Lang, hash?: string): string {
  const base = lang === 'it' ? '/' : '/en/';
  return hash ? `${base}#${hash}` : base;
}

export type Page = 'privacy';

/** Localized URL of a page: the home when `page` is missing, else `/privacy/` or `/en/privacy/`. */
export function pagePath(lang: Lang, page?: Page): string {
  return page ? `${path(lang)}${page}/` : path(lang);
}

export function mailto(lang: Lang): string {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(getDict(lang).contact.subject)}`;
}
