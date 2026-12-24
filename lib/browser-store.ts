type Storage = { load: () => string | null; save: (raw: string) => void };

/**
 * A value kept in the browser and read with useSyncExternalStore.
 * It lives outside React, so it survives a switch of language, which
 * mounts the whole page again. The server always renders `initial`.
 */
export function browserStore<T>(initial: T, storage: Storage, read: (saved: unknown) => T) {
  let value: T | undefined;
  const listeners = new Set<() => void>();

  const get = (): T => {
    if (value === undefined) {
      try {
        const raw = storage.load();
        value = raw ? read(JSON.parse(raw)) : initial;
      } catch {
        value = initial;
      }
    }
    return value;
  };

  return {
    get,
    getOnServer: () => initial,
    set(next: T) {
      value = next;
      try {
        storage.save(JSON.stringify(next));
      } catch {
        // Storage can be full or blocked. The value still works until the page closes.
      }
      listeners.forEach((listener) => listener());
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
  };
}

export const inSession = (key: string): Storage => ({
  load: () => window.sessionStorage.getItem(key),
  save: (raw) => window.sessionStorage.setItem(key, raw),
});

export const inCookie = (name: string): Storage => ({
  load: () => {
    const found = document.cookie.split("; ").find((part) => part.startsWith(`${name}=`));
    return found ? decodeURIComponent(found.slice(name.length + 1)) : null;
  },
  save: (raw) => {
    document.cookie = `${name}=${encodeURIComponent(raw)}; path=/; max-age=31536000; samesite=lax`;
  },
});
