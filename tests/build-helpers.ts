import { execSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

let built = false;
/** Build the site once per test run and return the two HTML pages. */
export function buildSite() {
  if (!built) {
    execSync('npx astro build', { stdio: 'pipe' });
    built = true;
  }
  return {
    it: readFileSync('dist/index.html', 'utf8'),
    en: readFileSync('dist/en/index.html', 'utf8'),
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
