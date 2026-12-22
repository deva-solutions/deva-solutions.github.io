import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/** The two built HTML pages (the build runs once in tests/global-setup.ts). */
export function buildSite() {
  return {
    it: readFileSync('dist/index.html', 'utf8'),
    en: readFileSync('dist/en/index.html', 'utf8'),
  };
}

/** The two built privacy pages. */
export function buildPrivacy() {
  return {
    it: readFileSync('dist/privacy/index.html', 'utf8'),
    en: readFileSync('dist/en/privacy/index.html', 'utf8'),
  };
}

export function builtCss(): string {
  const dir = 'dist/_astro';
  return readdirSync(dir).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(dir, f), 'utf8')).join('\n');
}

/** Visible text of the element with the given id (tags stripped). */
export function sectionText(html: string, id: string): string {
  const m = html.match(new RegExp(`<section[^>]*id="${id}"[^>]*>([\\s\\S]*?)</section>`));
  return m ? m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ') : '';
}
