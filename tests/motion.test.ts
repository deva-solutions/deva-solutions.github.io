import { describe, it, expect } from 'vitest';
import { builtCss } from './build-helpers';

const css = builtCss();
/** Top-level-ish rules: selector + body pairs (media blocks flattened). */
const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ sel: m[1].trim(), body: m[2] }));

describe('motion safety', () => {
  it('hides .reveal elements only when JS is running', () => {
    const hiding = rules.filter((r) => /\.reveal/.test(r.sel) && /opacity:\s*0(?![.\d])/.test(r.body));
    expect(hiding.length).toBeGreaterThan(0);
    for (const r of hiding) for (const s of r.sel.split(',')) expect(s).toMatch(/\.js\b/);
  });

  it('turns motion off under prefers-reduced-motion', () => {
    const block = css.match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*?\}\s*)\}/);
    expect(block).not.toBeNull();
    expect(block![1]).toContain('.reveal');
    expect(block![1]).toMatch(/\.curve|\.lines/);
  });
});
