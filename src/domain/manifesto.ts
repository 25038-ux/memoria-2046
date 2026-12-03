import type { Manifesto, ManifestoAction, ManifestoChoice } from './types';

const CHOICES: Readonly<Record<ManifestoChoice, string>> = {
  soin: 'prendre soin des personnes avant d’optimiser les systèmes',
  lien: 'renforcer les liens sans enfermer les individus',
  savoir: 'partager les savoirs sans renoncer à les vérifier',
};

const ACTIONS: Readonly<Record<ManifestoAction, string>> = {
  ecouter: 'écouter celles et ceux que le progrès oublie',
  reparer: 'réparer avant de remplacer',
  transmettre: 'laisser aux générations suivantes davantage de possibilités',
};

export function cleanVisitorName(value: string): string {
  return value.replace(/[\p{Cc}\p{Cf}]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 40);
}

export function createManifesto(choice: ManifestoChoice, action: ManifestoAction, name: string): Manifesto {
  return { choice, action, name: cleanVisitorName(name) };
}

export function manifestoText(manifesto: Manifesto): string {
  const signature = manifesto.name ? ` — ${manifesto.name}` : '';
  return `En 2046, je choisis de ${CHOICES[manifesto.choice]}. Aujourd’hui, je m’engage à ${ACTIONS[manifesto.action]}.${signature}`;
}

function isChoice(value: string | null): value is ManifestoChoice {
  return value !== null && Object.hasOwn(CHOICES, value);
}

function isAction(value: string | null): value is ManifestoAction {
  return value !== null && Object.hasOwn(ACTIONS, value);
}

export function manifestoFromParams(params: URLSearchParams): Manifesto | undefined {
  const choice = params.get('choix');
  const action = params.get('geste');
  if (!isChoice(choice) || !isAction(action)) return undefined;
  return createManifesto(choice, action, params.get('nom') ?? '');
}

export function manifestoToParams(manifesto: Manifesto): URLSearchParams {
  const params = new URLSearchParams({ choix: manifesto.choice, geste: manifesto.action });
  if (manifesto.name) params.set('nom', cleanVisitorName(manifesto.name));
  return params;
}
