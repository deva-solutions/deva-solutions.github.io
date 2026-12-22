import { describe, it, expect, beforeAll } from 'vitest';
import { buildSite, sectionText } from './build-helpers';
import { getDict } from '../src/i18n';

let pages: { it: string; en: string };
beforeAll(() => { pages = buildSite(); });

describe('results, audiences, team, contact', () => {
  it('discloses how each metric was measured', () => {
    const s = sectionText(pages.it, 'results');
    for (const m of getDict('it').metrics) expect(s).toContain(m.note);
  });

  it('shows four audiences', () => {
    const s = pages.it.match(/<section[^>]*id="audiences"[\s\S]*?<\/section>/)![0];
    expect(s.match(/<li class="aud/g)).toHaveLength(4);
  });

  it('shows the three founders and no LinkedIn links while unset', () => {
    const s = sectionText(pages.en, 'team');
    for (const n of ['Gabriele Vianello', 'Luca Marcianesi', 'Rania Zouaghi']) expect(s).toContain(n);
    expect(pages.en).not.toContain('linkedin.com');
  });

  it('links the pilot CTA to a prefilled email per language', () => {
    expect(pages.it).toContain('href="mailto:deva.q160@gmail.com?subject=Richiesta%20pilota%20DEVA"');
    expect(pages.en).toContain('href="mailto:deva.q160@gmail.com?subject=DEVA%20pilot%20request"');
  });

  it('shows the email address as readable text in contact and footer', () => {
    expect(sectionText(pages.it, 'contact')).toContain('deva.q160@gmail.com');
    const footer = pages.it.match(/<footer[\s\S]*?<\/footer>/)![0].replace(/<[^>]+>/g, ' ');
    expect(footer).toContain('deva.q160@gmail.com');
  });

  it('says in the footer that the company is not incorporated yet', () => {
    const footer = (html: string) => html.match(/<footer[\s\S]*?<\/footer>/)![0];
    expect(footer(pages.it)).toContain('progetto in fase di costituzione');
    expect(footer(pages.en)).toContain('in the process of being incorporated');
  });
});
