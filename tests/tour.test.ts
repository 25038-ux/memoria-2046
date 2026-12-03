import { describe, expect, it } from 'vitest';
import { CATALOGUE } from '../src/domain/catalogue';
import { currentExhibit, goToExhibit, moveTour, startTour, tourPosition, tourProgress } from '../src/domain/tour';

const ids = ['a', 'b', 'c'];

describe('guided tour state machine', () => {
  it('starts at the first exhibit or a requested one', () => {
    expect(startTour(ids).index).toBe(0);
    expect(startTour(ids, 'b').index).toBe(1);
    expect(startTour(ids, 'missing').index).toBe(0);
    expect(startTour([])).toEqual({ ids: [], index: 0 });
  });

  it('clamps movement and ignores invalid deltas', () => {
    const tour = startTour(ids, 'b');
    expect(moveTour(tour, 99).index).toBe(2);
    expect(moveTour(tour, -99).index).toBe(0);
    expect(moveTour(tour, 1.9).index).toBe(2);
    expect(moveTour(tour, Number.NaN)).toBe(tour);
    expect(moveTour(startTour([]), 1).ids).toEqual([]);
  });

  it('only navigates to an exhibit in the current itinerary', () => {
    const tour = startTour(ids);
    expect(goToExhibit(tour, 'c').index).toBe(2);
    expect(goToExhibit(tour, 'other')).toBe(tour);
  });

  it('reports the current exhibit, position and progress', () => {
    const tour = startTour(CATALOGUE.map(({ id }) => id), 'crispr-2012');
    expect(currentExhibit(tour, CATALOGUE)?.year).toBe(2012);
    expect(tourPosition(tour)).toBe('2 / 12');
    expect(tourProgress(tour)).toBe(17);
    expect(currentExhibit(startTour([]), CATALOGUE)).toBeUndefined();
    expect(tourPosition(startTour([]))).toBe('Aucune étape');
    expect(tourProgress(startTour([]))).toBe(0);
  });
});
