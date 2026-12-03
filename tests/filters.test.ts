import { describe, expect, it } from 'vitest';
import { CATALOGUE } from '../src/domain/catalogue';
import { DEFAULT_FILTERS, filterExhibits, normalizeText, validateCatalogue } from '../src/domain/filters';
import type { Exhibit } from '../src/domain/types';

describe('catalogue integrity', () => {
  it('contains twelve valid, unique and chronological exhibits', () => {
    expect(CATALOGUE).toHaveLength(12);
    expect(validateCatalogue(CATALOGUE)).toEqual([]);
    expect(filterExhibits(CATALOGUE, DEFAULT_FILTERS).map(({ year }) => year)).toEqual(
      [...CATALOGUE.map(({ year }) => year)].sort((a, b) => a - b),
    );
  });

  it('requires sources for history and forbids disguised predictions', () => {
    const base = CATALOGUE[0] as Exhibit;
    const invalid: Exhibit[] = [
      { ...base, id: 'copy' },
      { ...base, id: 'old', year: 1999 },
      { ...base, id: 'future-fact', year: 2040 },
      { ...base, id: 'past-fiction', era: 'projection' },
      { ...base, id: 'unsourced', source: undefined },
      { ...base, id: 'sourced-fiction', era: 'projection', year: 2040 },
    ];
    expect(validateCatalogue(invalid)).toHaveLength(6);
  });
});

describe('search and filters', () => {
  it('normalizes accents, case and surrounding whitespace', () => {
    expect(normalizeText('  PRÉSERVER l’Avenir  ')).toBe('preserver l’avenir');
  });

  it('matches every search term across exhibit fields', () => {
    const result = filterExhibits(CATALOGUE, { ...DEFAULT_FILTERS, query: '  PREMIER   iphone ' });
    expect(result.map(({ id }) => id)).toEqual(['iphone-2007']);
  });

  it('combines room and era filters', () => {
    const result = filterExhibits(CATALOGUE, { query: '', room: 'preserver', era: 'projection' });
    expect(result.map(({ id }) => id)).toEqual(['recifs-2038']);
  });

  it('returns no result for an impossible query', () => {
    expect(filterExhibits(CATALOGUE, { ...DEFAULT_FILTERS, query: 'introuvable zzz' })).toEqual([]);
  });
});
