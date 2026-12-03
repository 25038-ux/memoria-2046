export const ROOMS = ['relier', 'comprendre', 'soigner', 'preserver', 'explorer'] as const;
export type Room = (typeof ROOMS)[number];
export type Era = 'documente' | 'projection';

export interface Source {
  readonly label: string;
  readonly url: string;
}

export interface ExhibitImage {
  readonly src: string;
  readonly alt: string;
  readonly credit: string;
  readonly license: string;
  readonly source: string;
}

export interface Exhibit {
  readonly id: string;
  readonly year: number;
  readonly room: Room;
  readonly era: Era;
  readonly title: string;
  readonly eyebrow: string;
  readonly summary: string;
  readonly story: string;
  readonly legacy: string;
  readonly source?: Source;
  readonly image?: ExhibitImage;
}

export interface Filters {
  readonly query: string;
  readonly room: Room | 'toutes';
  readonly era: Era | 'toutes';
}

export interface TourState {
  readonly index: number;
  readonly ids: readonly string[];
}

export type ManifestoChoice = 'soin' | 'lien' | 'savoir';
export type ManifestoAction = 'ecouter' | 'reparer' | 'transmettre';

export interface Manifesto {
  readonly choice: ManifestoChoice;
  readonly action: ManifestoAction;
  readonly name: string;
}
