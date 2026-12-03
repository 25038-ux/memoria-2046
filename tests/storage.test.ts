import { describe, expect, it, vi } from 'vitest';
import { readStored, removeStored, writeStored } from '../src/domain/storage';
import type { KeyValueStore } from '../src/domain/storage';

function memoryStore(): KeyValueStore {
  const values = new Map<string, string>();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value); },
    removeItem: (key) => { values.delete(key); },
  };
}

describe('resilient local persistence', () => {
  it('reads, parses and writes values', () => {
    const store = memoryStore();
    const parse = (value: string) => Number.parseInt(value, 10);
    expect(readStored(store, 'visits', parse, 0)).toBe(0);
    expect(writeStored(store, 'visits', '3')).toBe(true);
    expect(readStored(store, 'visits', parse, 0)).toBe(3);
  });

  it('falls back for missing, invalid or unreadable values', () => {
    const store = memoryStore();
    expect(readStored(store, 'key', () => undefined, 'safe')).toBe('safe');
    const broken = { ...store, getItem: () => { throw new Error('denied'); } };
    expect(readStored(broken, 'key', (value) => value, 'safe')).toBe('safe');
  });

  it('contains write and removal failures', () => {
    const store = memoryStore();
    expect(removeStored(store, 'key')).toBe(true);
    const denied = {
      ...store,
      setItem: vi.fn(() => { throw new Error('quota'); }),
      removeItem: vi.fn(() => { throw new Error('denied'); }),
    };
    expect(writeStored(denied, 'key', 'value')).toBe(false);
    expect(removeStored(denied, 'key')).toBe(false);
  });
});
