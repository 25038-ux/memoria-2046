import { describe, expect, it } from 'vitest';
import { applyTheme, preferredTheme, THEME_KEY, toggleTheme } from '../src/ui/theme';
import type { KeyValueStore } from '../src/domain/storage';

function store(): KeyValueStore {
  const values = new Map<string, string>();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value); },
    removeItem: (key) => { values.delete(key); },
  };
}

describe('visitor theme preference', () => {
  it('uses the system preference when no choice is stored', () => {
    expect(preferredTheme(store(), true)).toBe('light');
    expect(preferredTheme(store(), false)).toBe('dark');
  });

  it('honors only valid stored choices', () => {
    const memory = store();
    memory.setItem(THEME_KEY, 'light');
    expect(preferredTheme(memory, false)).toBe('light');
    memory.setItem(THEME_KEY, 'unexpected');
    expect(preferredTheme(memory, false)).toBe('dark');
  });

  it('updates accessible controls and persists toggles', () => {
    const memory = store();
    const root = document.documentElement;
    const button = document.createElement('button');
    applyTheme(root, button, 'dark');
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(toggleTheme(root, button, memory)).toBe('light');
    expect(root.dataset.theme).toBe('light');
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(memory.getItem(THEME_KEY)).toBe('light');
    expect(toggleTheme(root, button, memory)).toBe('dark');
  });
});
