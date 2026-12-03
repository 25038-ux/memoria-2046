import { readStored, writeStored } from '../domain/storage';
import type { KeyValueStore } from '../domain/storage';

export type Theme = 'dark' | 'light';
export const THEME_KEY = 'memoria-theme';

function parseTheme(value: string): Theme | undefined {
  return value === 'light' || value === 'dark' ? value : undefined;
}

export function preferredTheme(store: KeyValueStore, systemPrefersLight: boolean): Theme {
  return readStored(store, THEME_KEY, parseTheme, systemPrefersLight ? 'light' : 'dark');
}

export function applyTheme(root: HTMLElement, button: HTMLButtonElement, theme: Theme): Theme {
  root.dataset.theme = theme;
  const next = theme === 'dark' ? 'light' : 'dark';
  button.setAttribute('aria-label', `Passer au thème ${next === 'light' ? 'clair' : 'sombre'}`);
  button.setAttribute('aria-pressed', String(theme === 'light'));
  button.textContent = next === 'light' ? '☼' : '☾';
  return theme;
}

export function toggleTheme(root: HTMLElement, button: HTMLButtonElement, store: KeyValueStore): Theme {
  const next: Theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(root, button, next);
  writeStored(store, THEME_KEY, next);
  return next;
}
