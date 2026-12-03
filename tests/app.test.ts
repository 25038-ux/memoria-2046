import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { initApp } from '../src/app';

function byId<T extends HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
}

function loadMuseum(): void {
  const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8')
    .replace(/<link rel="stylesheet"[^>]*>/, '')
    .replace(/<script type="module"[^>]*><\/script>/, '');
  document.open();
  document.write(html);
  document.close();
  window.localStorage.clear();
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: vi.fn().mockResolvedValue(undefined) } });
  initApp();
}

describe('museum integration', () => {
  beforeEach(() => loadMuseum());

  it('searches, combines filters and resets the complete collection', () => {
    expect(document.querySelectorAll('.exhibit')).toHaveLength(12);
    const search = byId<HTMLInputElement>('search-input');
    search.value = 'réparer les lettres';
    search.dispatchEvent(new Event('input', { bubbles: true }));
    expect(document.querySelectorAll('.empty-state')).toHaveLength(1);
    search.value = 'crispr';
    search.dispatchEvent(new Event('input', { bubbles: true }));
    expect(document.querySelectorAll('.exhibit')).toHaveLength(1);
    byId<HTMLSelectElement>('room-filter').value = 'explorer';
    byId('room-filter').dispatchEvent(new Event('change', { bubbles: true }));
    expect(document.querySelectorAll('.empty-state')).toHaveLength(1);
    byId('reset-filters').click();
    expect(document.querySelectorAll('.exhibit')).toHaveLength(12);
    expect(byId('result-count').textContent).toBe('12 œuvres exposées');
    expect(search.value).toBe('');
  });

  it('filters speculative futures and opens a native cartel', () => {
    const era = byId<HTMLSelectElement>('era-filter');
    era.value = 'projection';
    era.dispatchEvent(new Event('change', { bubbles: true }));
    expect(document.querySelectorAll('.exhibit')).toHaveLength(3);
    expect(byId('result-count').textContent).toBe('3 œuvres exposées');
    (document.querySelector('.exhibit__open') as HTMLButtonElement).click();
    expect(byId<HTMLDialogElement>('exhibit-dialog').open).toBe(true);
    expect(document.querySelector('#dialog-title')?.textContent).toBe('La consultation sans distance');
    byId('dialog-close').click();
    expect(byId<HTMLDialogElement>('exhibit-dialog').open).toBe(false);
  });

  it('runs a bounded guided tour with buttons and keyboard shortcuts', () => {
    byId('start-tour').click();
    expect(byId('visite').hidden).toBe(false);
    expect(byId<HTMLButtonElement>('tour-prev').disabled).toBe(true);
    byId('tour-next').click();
    expect(byId('tour-title').textContent).toBe('Écrire avec les lettres du vivant');
    expect(byId('tour-position').textContent).toBe('2 / 12');
    byId('visite').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(byId('tour-position').textContent).toBe('3 / 12');
    byId('visite').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    expect(byId('tour-position').textContent).toBe('2 / 12');
    byId('tour-open').click();
    expect(byId<HTMLDialogElement>('exhibit-dialog').open).toBe(true);
    byId('dialog-close').click();
    byId('close-tour').click();
    expect(byId('visite').hidden).toBe(true);
  });

  it('uses the full collection when a tour starts from an empty filter', () => {
    const search = byId<HTMLInputElement>('search-input');
    search.value = 'aucun-resultat';
    search.dispatchEvent(new Event('input', { bubbles: true }));
    byId('start-tour').click();
    expect(byId('tour-position').textContent).toBe('1 / 12');
  });

  it('composes, links and copies a visitor manifesto', async () => {
    byId<HTMLInputElement>('visitor-name').value = 'Gemba';
    byId<HTMLFormElement>('manifesto-form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    expect(byId('manifesto-output').textContent).toContain('— Gemba');
    expect(byId('share-row').hidden).toBe(false);
    expect(byId<HTMLAnchorElement>('share-link').href).toContain('choix=soin');
    byId('copy-manifesto').click();
    await vi.waitFor(() => expect(byId('copy-status').textContent).toBe('Copié. Le futur circule.'));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(expect.stringContaining('Gemba'));
  });

  it('offers the share link when clipboard access fails', async () => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) } });
    byId<HTMLFormElement>('manifesto-form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    byId('copy-manifesto').click();
    await vi.waitFor(() => expect(byId('copy-status').textContent).toContain('Copie impossible'));
  });

  it('rejects forged manifesto choices without corrupting the output', () => {
    const choice = document.querySelector<HTMLInputElement>('input[name="choix"]') as HTMLInputElement;
    choice.value = 'forged';
    byId<HTMLFormElement>('manifesto-form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    expect(byId('copy-status').textContent).toContain('Choisissez une valeur');
    byId('copy-manifesto').click();
    expect(navigator.clipboard.writeText).not.toHaveBeenCalled();
  });

  it('toggles and stores the visitor theme', () => {
    const initial = document.documentElement.dataset.theme;
    byId('theme-toggle').click();
    expect(document.documentElement.dataset.theme).not.toBe(initial);
    expect(window.localStorage.getItem('memoria-theme')).toBe(document.documentElement.dataset.theme);
  });
});
