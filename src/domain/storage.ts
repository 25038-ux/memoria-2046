export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function readStored<T>(
  store: KeyValueStore,
  key: string,
  parse: (value: string) => T | undefined,
  fallback: T,
): T {
  try {
    const value = store.getItem(key);
    return value === null ? fallback : (parse(value) ?? fallback);
  } catch {
    return fallback;
  }
}

export function writeStored(store: KeyValueStore, key: string, value: string): boolean {
  try {
    store.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function removeStored(store: KeyValueStore, key: string): boolean {
  try {
    store.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
