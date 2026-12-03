import { CATALOGUE } from './domain/catalogue';
import { filterExhibits, validateCatalogue } from './domain/filters';
import { manifestoFromParams, manifestoText, manifestoToParams } from './domain/manifesto';
import { currentExhibit, moveTour, startTour, tourPosition, tourProgress } from './domain/tour';
import type { Era, Filters, Manifesto, Room, TourState } from './domain/types';
import { ROOMS } from './domain/types';
import { closeOnBackdrop, openExhibitDialog } from './ui/dialog';
import { requireElement } from './ui/dom';
import { renderExhibits, renderManifesto } from './ui/exhibits';
import { applyTheme, preferredTheme, toggleTheme } from './ui/theme';

function roomValue(value: string): Room | 'toutes' {
  return ROOMS.includes(value as Room) ? value as Room : 'toutes';
}

function eraValue(value: string): Era | 'toutes' {
  return value === 'documente' || value === 'projection' ? value : 'toutes';
}

export function initApp(): void {
  const catalogueErrors = validateCatalogue(CATALOGUE);
  if (catalogueErrors.length > 0) throw new Error(catalogueErrors.join('\n'));

  const grid = requireElement('exhibit-grid');
  const search = requireElement<HTMLInputElement>('search-input');
  const room = requireElement<HTMLSelectElement>('room-filter');
  const era = requireElement<HTMLSelectElement>('era-filter');
  const count = requireElement('result-count');
  const dialog = requireElement<HTMLDialogElement>('exhibit-dialog');
  const tourPanel = requireElement('visite');
  const startButton = requireElement<HTMLButtonElement>('start-tour');
  const manifestoOutput = requireElement('manifesto-output');
  const shareRow = requireElement('share-row');
  const shareLink = requireElement<HTMLAnchorElement>('share-link');
  const copyStatus = requireElement('copy-status');
  const themeButton = requireElement<HTMLButtonElement>('theme-toggle');
  let tour: TourState = startTour(CATALOGUE.map(({ id }) => id));
  let activeManifesto: Manifesto | undefined;

  const openDialog = (exhibit: (typeof CATALOGUE)[number]) => openExhibitDialog(dialog, exhibit);
  const filters = (): Filters => ({ query: search.value, room: roomValue(room.value), era: eraValue(era.value) });

  function updateGallery(): void {
    const visible = filterExhibits(CATALOGUE, filters());
    renderExhibits(grid, visible, openDialog);
    count.textContent = `${visible.length} œuvre${visible.length > 1 ? 's' : ''} exposée${visible.length > 1 ? 's' : ''}`;
  }

  function updateTour(): void {
    const exhibit = currentExhibit(tour, CATALOGUE);
    if (!exhibit) {
      tourPanel.hidden = true;
      return;
    }
    requireElement('tour-year').textContent = String(exhibit.year);
    requireElement('tour-era').textContent = exhibit.era === 'documente' ? 'Archive vérifiée' : 'Fiction spéculative';
    requireElement('tour-title').textContent = exhibit.title;
    requireElement('tour-summary').textContent = exhibit.summary;
    requireElement('tour-position').textContent = tourPosition(tour);
    requireElement('tour-announcement').textContent = `Étape ${tourPosition(tour)} : ${exhibit.title}`;
    requireElement<HTMLProgressElement>('tour-progress').value = tourProgress(tour);
    requireElement<HTMLButtonElement>('tour-prev').disabled = tour.index === 0;
    requireElement<HTMLButtonElement>('tour-next').disabled = tour.index >= tour.ids.length - 1;
  }

  function navigateTour(delta: number): void {
    tour = moveTour(tour, delta);
    updateTour();
  }

  search.addEventListener('input', updateGallery);
  room.addEventListener('change', updateGallery);
  era.addEventListener('change', updateGallery);
  requireElement('reset-filters').addEventListener('click', () => {
    search.value = '';
    room.value = 'toutes';
    era.value = 'toutes';
    updateGallery();
    search.focus();
  });

  requireElement('dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', closeOnBackdrop);
  startButton.addEventListener('click', () => {
    const visible = filterExhibits(CATALOGUE, filters());
    const itinerary = visible.length > 0 ? visible : CATALOGUE;
    tour = startTour(itinerary.map(({ id }) => id));
    tourPanel.hidden = false;
    updateTour();
    tourPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  requireElement('close-tour').addEventListener('click', () => {
    tourPanel.hidden = true;
    startButton.focus();
  });
  requireElement('tour-prev').addEventListener('click', () => navigateTour(-1));
  requireElement('tour-next').addEventListener('click', () => navigateTour(1));
  requireElement('tour-open').addEventListener('click', () => {
    const exhibit = currentExhibit(tour, CATALOGUE);
    if (exhibit) openDialog(exhibit);
  });
  tourPanel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') navigateTour(-1);
    if (event.key === 'ArrowRight') navigateTour(1);
  });

  applyTheme(document.documentElement, themeButton, preferredTheme(window.localStorage, window.matchMedia?.('(prefers-color-scheme: light)').matches ?? false));
  themeButton.addEventListener('click', () => toggleTheme(document.documentElement, themeButton, window.localStorage));

  requireElement<HTMLFormElement>('manifesto-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    new FormData(event.currentTarget as HTMLFormElement).forEach((value, key) => {
      if (typeof value === 'string') params.set(key, value);
    });
    activeManifesto = manifestoFromParams(params);
    if (!activeManifesto) {
      copyStatus.textContent = 'Choisissez une valeur et un geste valides.';
      return;
    }
    renderManifesto(manifestoOutput, activeManifesto);
    const url = new URL(window.location.href);
    url.search = manifestoToParams(activeManifesto).toString();
    url.hash = 'atelier';
    shareLink.href = url.toString();
    shareRow.hidden = false;
    copyStatus.textContent = '';
  });

  requireElement('copy-manifesto').addEventListener('click', async () => {
    if (!activeManifesto) return;
    try {
      await navigator.clipboard.writeText(`${manifestoText(activeManifesto)}\n${shareLink.href}`);
      copyStatus.textContent = 'Copié. Le futur circule.';
    } catch {
      copyStatus.textContent = 'Copie impossible : utilisez le lien de partage.';
    }
  });

  updateGallery();
}
