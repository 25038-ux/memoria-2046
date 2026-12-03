import { describe, expect, it } from 'vitest';
import { cleanVisitorName, createManifesto, manifestoFromParams, manifestoText, manifestoToParams } from '../src/domain/manifesto';

describe('visitor manifesto', () => {
  it('cleans control characters, whitespace and excessive length', () => {
    expect(cleanVisitorName('  Ada\u0000   Lovelace  ')).toBe('Ada Lovelace');
    expect(cleanVisitorName('x'.repeat(50))).toHaveLength(40);
  });

  it('composes a personal and readable commitment', () => {
    const manifesto = createManifesto('soin', 'reparer', ' Ada ');
    expect(manifestoText(manifesto)).toContain('prendre soin des personnes');
    expect(manifestoText(manifesto)).toContain('réparer avant de remplacer');
    expect(manifestoText(manifesto)).toContain('— Ada');
  });

  it('round-trips valid choices through shareable parameters', () => {
    for (const choice of ['soin', 'lien', 'savoir'] as const) {
      for (const action of ['ecouter', 'reparer', 'transmettre'] as const) {
        const manifesto = createManifesto(choice, action, '');
        expect(manifestoFromParams(manifestoToParams(manifesto))).toEqual(manifesto);
      }
    }
  });

  it('rejects missing or forged parameters', () => {
    expect(manifestoFromParams(new URLSearchParams())).toBeUndefined();
    expect(manifestoFromParams(new URLSearchParams({ choix: 'argent', geste: 'reparer' }))).toBeUndefined();
    expect(manifestoFromParams(new URLSearchParams({ choix: 'lien', geste: 'detruire' }))).toBeUndefined();
  });

  it('omits an anonymous signature and empty name parameter', () => {
    const manifesto = createManifesto('savoir', 'transmettre', '');
    expect(manifestoText(manifesto)).not.toContain('—');
    expect(manifestoToParams(manifesto).has('nom')).toBe(false);
  });
});
