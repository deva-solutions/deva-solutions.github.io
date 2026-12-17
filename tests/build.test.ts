import { describe, it, expect, beforeAll } from 'vitest';
import { buildSite } from './build-helpers';

const SITE = 'https://deva-solutions.github.io';
let pages: { it: string; en: string };

beforeAll(() => {
  pages = buildSite();
});

describe('layout', () => {
  it('sets the document language', () => {
    expect(pages.it).toMatch(/<html[^>]*lang="it"/);
    expect(pages.en).toMatch(/<html[^>]*lang="en"/);
  });

  it('declares hreflang alternates and self canonical', () => {
    for (const html of [pages.it, pages.en]) {
      expect(html).toContain(`<link rel="alternate" hreflang="it" href="${SITE}/">`);
      expect(html).toContain(`<link rel="alternate" hreflang="en" href="${SITE}/en/">`);
      expect(html).toContain(`<link rel="alternate" hreflang="x-default" href="${SITE}/">`);
    }
    expect(pages.it).toContain(`<link rel="canonical" href="${SITE}/">`);
    expect(pages.en).toContain(`<link rel="canonical" href="${SITE}/en/">`);
  });

  it('keeps English links inside /en/ and offers a switch back to /', () => {
    expect(pages.en).not.toMatch(/href="\/#/);
    expect(pages.en).toContain('href="/en/#platform"');
    expect(pages.en).toMatch(/<a[^>]*href="\/"[^>]*hreflang="it"/);
    expect(pages.it).toMatch(/<a[^>]*href="\/en\/"[^>]*hreflang="en"/);
  });

  it('loads nothing from third-party hosts', () => {
    for (const html of [pages.it, pages.en]) {
      const urls = [...html.matchAll(/(?:src|href)="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
      const external = urls.filter((u) => !u.startsWith(SITE) && !u.startsWith('https://www.linkedin.com/'));
      expect(external).toEqual([]);
      expect(html).not.toContain('fonts.googleapis.com');
    }
  });

  it('renders the logo as DEVA without a trailing dot', () => {
    expect(pages.it).toMatch(/class="logo[^"]*"[^>]*>\s*DEVA\s*</);
  });
});
