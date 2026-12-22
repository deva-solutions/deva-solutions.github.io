import { describe, it, expect, beforeAll } from 'vitest';
import { buildSite } from './build-helpers';

let pages: { it: string; en: string };
beforeAll(() => { pages = buildSite(); });

describe('hero', () => {
  it('has exactly one h1 containing the verified-data line', () => {
    expect(pages.it.match(/<h1/g)).toHaveLength(1);
    expect(pages.it).toMatch(/<h1[^>]*>[\s\S]*Dati verificati\.[\s\S]*<\/h1>/);
    expect(pages.en).toMatch(/<h1[^>]*>[\s\S]*Verified data\.[\s\S]*<\/h1>/);
  });

  it('shows the three metrics in the hero', () => {
    const hero = pages.it.match(/<section[^>]*id="top"[\s\S]*?<\/section>/)![0];
    for (const v of ['oltre 98%', '8-12 s', '1.800', 'righe trovate su 1.800, lettura Adattiva']) expect(hero).toContain(v);
    expect(pages.en).toContain('over 98%');
  });

  it('points the hero CTA to the contact section', () => {
    const hero = pages.en.match(/<section[^>]*id="top"[\s\S]*?<\/section>/)![0];
    expect(hero).toMatch(/<a[^>]*href="\/en\/#contact"[^>]*>[\s\S]*Request a pilot/);
  });
});

describe('hero metrics caption', () => {
  it('labels the hero metrics as prototype results in visible text', () => {
    const hero = pages.it.match(/<section[^>]*id="top"[\s\S]*?<\/section>/)![0];
    const visible = hero.replace(/<[^>]+>/g, ' ');
    expect(visible).toContain('Risultati del prototipo');
    const heroEn = pages.en.match(/<section[^>]*id="top"[\s\S]*?<\/section>/)![0].replace(/<[^>]+>/g, ' ');
    expect(heroEn).toContain('Prototype results');
  });
});

describe('hero background', () => {
  it('has no decorative lines crossing the screen', () => {
    const hero = pages.it.match(/<section[^>]*id="top"[\s\S]*?<\/section>/)![0];
    expect(hero).not.toMatch(/<svg|<path/);
  });
});
