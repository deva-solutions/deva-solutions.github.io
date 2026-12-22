import { describe, it, expect, beforeAll } from 'vitest';
import { buildSite, sectionText } from './build-helpers';

let pages: { it: string; en: string };
beforeAll(() => { pages = buildSite(); });

const section = (html: string, id: string) =>
  html.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</section>`))?.[0] ?? '';

describe('problem, platform, configs, security', () => {
  it('renders the four sections in both languages', () => {
    for (const html of [pages.it, pages.en])
      for (const id of ['problem', 'platform', 'configs', 'security'])
        expect(sectionText(html, id).length, id).toBeGreaterThan(50);
  });

  it('lists five platform steps in an ordered list', () => {
    const s = section(pages.it, 'platform');
    const ol = s.match(/<ol[\s\S]*?<\/ol>/)![0];
    expect(ol.match(/<li/g)).toHaveLength(5);
  });

  it('gives each reading mode its own figures, and none to the deployments', () => {
    const it_ = sectionText(pages.it, 'modes');
    for (const v of ['Rapida', '98,4%', '~8 s', 'Adattiva', '99%', '97%', '~12 s']) expect(it_).toContain(v);
    const en = sectionText(pages.en, 'modes');
    for (const v of ['Fast', '98.4%', 'Adaptive', '97%']) expect(en).toContain(v);
    expect(sectionText(pages.it, 'configs')).not.toMatch(/%|\d s\b/);
  });

  it('links the reading modes from both the desktop and the mobile menu', () => {
    const header = (html: string) => html.match(/<header[\s\S]*?<\/header>/)![0];
    expect(header(pages.it).match(/href="\/#modes"[^>]*>Lettura</g)).toHaveLength(2);
    expect(header(pages.en).match(/href="\/en\/#modes"[^>]*>Reading</g)).toHaveLength(2);
  });

  it('names the three deployments', () => {
    const it_ = sectionText(pages.it, 'configs');
    for (const n of ['Sicura', 'Compatta', 'Cloud europeo']) expect(it_).toContain(n);
    const en = sectionText(pages.en, 'configs');
    for (const n of ['Secure', 'Compact', 'European cloud']) expect(en).toContain(n);
  });

  it('lists the standards with "designed in line with" phrasing', () => {
    const s = sectionText(pages.it, 'security');
    for (const n of ['GDPR', 'AI Act', 'NIST AI 100-1', 'NIST AI 600-1']) expect(s).toContain(n);
    expect(s).toContain('Progettato secondo');
  });
});
