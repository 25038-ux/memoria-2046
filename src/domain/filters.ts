import type { Exhibit, Filters } from './types';

export const DEFAULT_FILTERS: Filters = { query: '', room: 'toutes', era: 'toutes' };

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('fr')
    .trim();
}

function matchesQuery(exhibit: Exhibit, query: string): boolean {
  if (!query) return true;
  const haystack = normalizeText([
    exhibit.title,
    exhibit.eyebrow,
    exhibit.summary,
    exhibit.story,
    exhibit.year,
  ].join(' '));
  return normalizeText(query)
    .split(/\s+/)
    .every((term) => haystack.includes(term));
}

export function filterExhibits(
  exhibits: readonly Exhibit[],
  filters: Filters,
): Exhibit[] {
  return exhibits
    .filter((exhibit) => filters.room === 'toutes' || exhibit.room === filters.room)
    .filter((exhibit) => filters.era === 'toutes' || exhibit.era === filters.era)
    .filter((exhibit) => matchesQuery(exhibit, filters.query))
    .sort((left, right) => left.year - right.year || left.id.localeCompare(right.id));
}

export function validateCatalogue(exhibits: readonly Exhibit[]): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const exhibit of exhibits) {
    if (ids.has(exhibit.id)) errors.push(`Identifiant dupliqué : ${exhibit.id}`);
    ids.add(exhibit.id);
    if (exhibit.year < 2006 || exhibit.year > 2046) errors.push(`Année invalide : ${exhibit.id}`);
    if (exhibit.era === 'documente' && exhibit.year > 2026) errors.push(`Futur présenté comme documenté : ${exhibit.id}`);
    if (exhibit.era === 'projection' && exhibit.year <= 2026) errors.push(`Projection sans futur : ${exhibit.id}`);
    if (exhibit.era === 'documente' && !exhibit.source) errors.push(`Source absente : ${exhibit.id}`);
    if (exhibit.era === 'projection' && exhibit.source) errors.push(`Source factuelle sur une projection : ${exhibit.id}`);
  }
  return errors;
}
