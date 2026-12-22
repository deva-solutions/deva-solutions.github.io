import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { buildPrivacy, buildSite } from './build-helpers';

const css = readFileSync('src/styles/global.css', 'utf8');
const tokens = (block: string) => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]));
const dark = tokens(css.match(/:root \{([\s\S]*?)\n\}/)![1]);
const light = { ...dark, ...tokens(css.match(/:root\[data-theme='light'\] \{([\s\S]*?)\n\}/)![1]) };

const lum = (hex: string) => {
  const h = hex.length === 4 ? hex.replace(/[^#]/g, '$&$&') : hex;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

describe('themes', () => {
  it.each([['dark', dark], ['light', light]])('%s: text is readable on every background (WCAG AA)', (_, t) => {
    for (const bg of ['ink', 'ink-2'])
      for (const fg of ['text', 'strong', 'muted', 'tq-l', 'tq-xl'])
        expect(contrast(t[fg], t[bg]), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
    const stops = [...`${t['hero-gradient']}${t['contact-gradient']}`.matchAll(/#[0-9a-f]{6}/g)].map((m) => m[0]);
    if (t === light) for (const s of stops) for (const fg of ['text', 'tq-xl']) expect(contrast(t[fg], s), `${fg} on ${s}`).toBeGreaterThanOrEqual(4.5);
  });

  it('components take white and tints from the tokens, so both themes work', () => {
    const bad = readdirSync('src/components').filter((f) => f !== 'Team.astro')
      .filter((f) => /#fff\b|rgba\(\d/.test(readFileSync(`src/components/${f}`, 'utf8')));
    expect(bad).toEqual([]);
  });

  it('every page has the labelled button and restores the choice before painting', () => {
    for (const html of [...Object.values(buildSite()), ...Object.values(buildPrivacy())]) {
      expect(html).toMatch(/<button class="theme"[^>]*aria-label="[^"]+"/);
      expect(html.slice(0, html.indexOf('</head>'))).toContain("localStorage.getItem('theme')");
    }
  });
});
