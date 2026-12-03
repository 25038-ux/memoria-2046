import type { Exhibit, TourState } from './types';

export function startTour(ids: readonly string[], firstId?: string): TourState {
  if (ids.length === 0) return { ids: [], index: 0 };
  const requested = firstId === undefined ? 0 : ids.indexOf(firstId);
  return { ids: [...ids], index: Math.max(0, requested) };
}

export function moveTour(tour: TourState, delta: number): TourState {
  if (tour.ids.length === 0 || !Number.isFinite(delta)) return tour;
  const index = Math.min(tour.ids.length - 1, Math.max(0, tour.index + Math.trunc(delta)));
  return { ...tour, index };
}

export function goToExhibit(tour: TourState, id: string): TourState {
  const index = tour.ids.indexOf(id);
  return index < 0 ? tour : { ...tour, index };
}

export function currentExhibit(tour: TourState, exhibits: readonly Exhibit[]): Exhibit | undefined {
  const id = tour.ids[tour.index];
  return exhibits.find((exhibit) => exhibit.id === id);
}

export function tourProgress(tour: TourState): number {
  return tour.ids.length === 0 ? 0 : Math.round(((tour.index + 1) / tour.ids.length) * 100);
}

export function tourPosition(tour: TourState): string {
  return tour.ids.length === 0 ? 'Aucune étape' : `${tour.index + 1} / ${tour.ids.length}`;
}
