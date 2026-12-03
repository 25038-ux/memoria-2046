import { describe, expect, it, vi } from 'vitest';
import { CATALOGUE } from '../src/domain/catalogue';
import { createManifesto } from '../src/domain/manifesto';
import type { Exhibit } from '../src/domain/types';
import { exhibitCard, exhibitDetail, renderExhibits, renderManifesto } from '../src/ui/exhibits';

const documented = CATALOGUE.find(({ id }) => id === 'iphone-2007') as Exhibit;
const abstract = CATALOGUE.find(({ id }) => id === 'crispr-2012') as Exhibit;
const projection = CATALOGUE.find(({ id }) => id === 'assemblee-2046') as Exhibit;

describe('exhibit rendering', () => {
  it('renders a photographic card and opens the selected exhibit', () => {
    const onOpen = vi.fn();
    const card = exhibitCard(documented, onOpen);
    const button = card.querySelector('button') as HTMLButtonElement;
    button.click();
    expect(onOpen).toHaveBeenCalledWith(documented);
    expect(card.querySelector('img')?.getAttribute('alt')).toContain('Premier iPhone');
    expect(card.textContent).toContain('Archive vérifiée');
  });

  it('uses an editorial abstract when no photograph exists', () => {
    const card = exhibitCard(abstract, vi.fn());
    expect(card.querySelector('img')).toBeNull();
    expect(card.querySelector('.exhibit__abstract')?.textContent).toBe('2012');
  });

  it('replaces results and renders an empty state only once', () => {
    const container = document.createElement('div');
    renderExhibits(container, [documented], vi.fn());
    expect(container.querySelectorAll('article')).toHaveLength(1);
    renderExhibits(container, [], vi.fn());
    renderExhibits(container, [], vi.fn());
    expect(container.querySelectorAll('.empty-state')).toHaveLength(1);
    expect(container.textContent).toContain('Aucune trace');
  });

  it('renders detailed provenance and image attribution', () => {
    const detail = exhibitDetail(documented);
    const container = document.createElement('div');
    container.append(detail);
    expect(container.textContent).toContain('Ce qui s’est passé');
    expect(container.querySelectorAll('a')).toHaveLength(2);
    expect(container.querySelector('.detail__image')).not.toBeNull();
  });

  it('labels projections without inventing a factual source', () => {
    const container = document.createElement('div');
    container.append(exhibitDetail(projection));
    expect(container.textContent).toContain('Fiction spéculative');
    expect(container.textContent).toContain('Le choix à écrire');
    expect(container.querySelectorAll('a')).toHaveLength(0);
  });

  it('renders the visitor manifesto as text, never markup', () => {
    const container = document.createElement('div');
    renderManifesto(container, createManifesto('lien', 'ecouter', '<img src=x>'));
    expect(container.querySelector('img')).toBeNull();
    expect(container.textContent).toContain('<img src=x>');
  });
});
