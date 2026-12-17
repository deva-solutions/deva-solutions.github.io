import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { getDict } from '../src/i18n';
import { strings } from './helpers';

const dictStrings = [...strings(getDict('it')), ...strings(getDict('en'))];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
}

describe('content rules', () => {
  it('dictionaries contain no forbidden names or placeholders', () => {
    const bad = dictStrings.filter((s) => /UnivPM|Mistral|\[[^\]]+\]/i.test(s) || /\bTBD\b|DEVA\./.test(s));
    expect(bad).toEqual([]);
  });

  it('never claims certification', () => {
    expect(dictStrings.filter((s) => /\b(certified|certification|certificato|certificata|certificazione)\b/i.test(s))).toEqual([]);
  });

  it('source files never mention forbidden names', () => {
    const bad = files('src')
      .filter((f) => /\.(astro|ts|css)$/.test(f))
      .filter((f) => {
        const t = readFileSync(f, 'utf8');
        return /UnivPM|Mistral/i.test(t) || /DEVA\./.test(t);
      });
    expect(bad).toEqual([]);
  });
});
