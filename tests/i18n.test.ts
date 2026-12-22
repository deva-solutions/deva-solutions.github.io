import { describe, it, expect } from 'vitest';
import { getDict, path } from '../src/i18n';
import { shape } from './helpers';

const it_ = getDict('it');
const en = getDict('en');

describe('i18n dictionaries', () => {
  it('it and en have identical key shape', () => {
    expect(shape(en)).toEqual(shape(it_));
  });

  it('has the required item counts', () => {
    for (const d of [it_, en]) {
      expect(d.metrics).toHaveLength(3);
      expect(d.platform.steps).toHaveLength(5);
      expect(d.modes.items).toHaveLength(2);
      expect(d.configs.items).toHaveLength(3);
      expect(d.audiences.items).toHaveLength(4);
      expect(d.team.members).toHaveLength(3);
    }
  });

  it('team names match the founders', () => {
    const names = ['Gabriele Vianello', 'Luca Marcianesi', 'Rania Zouaghi'];
    expect(it_.team.members.map((m) => m.name)).toEqual(names);
    expect(en.team.members.map((m) => m.name)).toEqual(names);
  });

  it('builds localized paths', () => {
    expect(path('it')).toBe('/');
    expect(path('en')).toBe('/en/');
    expect(path('en', 'team')).toBe('/en/#team');
    expect(path('it', 'contact')).toBe('/#contact');
  });
});

describe('security copy', () => {
  it('limits the offline claim to on-site deployments', () => {
    const it_auto = it_.security.points.find((p) => p.title === 'Autonomia operativa')!;
    const en_auto = en.security.points.find((p) => p.title === 'Operational autonomy')!;
    expect(it_auto.body).toMatch(/in sede/);
    expect(en_auto.body).toMatch(/on-site/);
  });
});
