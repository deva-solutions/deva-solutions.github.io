import { describe, it, expect } from 'vitest';
import { buildPrivacy, buildSite, sectionText } from './build-helpers';

const SITE = 'https://deva-solutions.github.io';
const pages = buildPrivacy();
const home = buildSite();

describe('privacy page', () => {
  it('names the controllers, a contact and the supervisory authority', () => {
    for (const html of [pages.it, pages.en])
      for (const s of ['Gabriele Vianello', 'Luca Marcianesi', 'Rania Zouaghi', 'deva.q160@gmail.com', 'garanteprivacy.it', 'Google', 'GitHub Pages'])
        expect(html).toContain(s);
  });

  it('declares its own canonical, alternates and title', () => {
    expect(pages.it).toContain(`<link rel="canonical" href="${SITE}/privacy/">`);
    expect(pages.en).toContain(`<link rel="canonical" href="${SITE}/en/privacy/">`);
    for (const html of [pages.it, pages.en]) {
      expect(html).toContain(`<link rel="alternate" hreflang="it" href="${SITE}/privacy/">`);
      expect(html).toContain(`<link rel="alternate" hreflang="en" href="${SITE}/en/privacy/">`);
      expect(html.match(/<h1/g)).toHaveLength(1);
    }
    expect(pages.it).toContain('<title>Informativa privacy · DEVA</title>');
  });

  it('switches language without leaving the page', () => {
    expect(pages.it).toMatch(/<a[^>]*href="\/en\/privacy\/"[^>]*hreflang="en"/);
    expect(pages.en).toMatch(/<a[^>]*href="\/privacy\/"[^>]*hreflang="it"/);
  });

  it('is linked from the contact section and the footer', () => {
    for (const [html, href] of [[home.it, '/privacy/'], [home.en, '/en/privacy/']]) {
      expect(html.match(/<section[^>]*id="contact"[\s\S]*?<\/section>/)![0]).toContain(`href="${href}"`);
      expect(html.match(/<footer[\s\S]*?<\/footer>/)![0]).toContain(`href="${href}"`);
    }
  });

  it('keeps its claims true: no cookies, no forms, nothing from third parties', () => {
    for (const html of [pages.it, pages.en, home.it, home.en]) {
      expect(html).not.toMatch(/document\.cookie|<form|<iframe/);
      const urls = [...html.matchAll(/(?:src|href)="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
      expect(urls.filter((u) => !u.startsWith(SITE))).toEqual([]);
    }
  });
});
