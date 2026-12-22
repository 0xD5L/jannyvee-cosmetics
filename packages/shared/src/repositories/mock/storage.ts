import { RepositoryError } from "../../types/common";

export const MOCK_STORAGE_KEYS = {
  categories: "jannyvee:mock:categories:v1",
  products: "jannyvee:mock:products:v1",
  orders: "jannyvee:mock:orders:v1",
  settings: "jannyvee:mock:settings:v1",
  session: "jannyvee:mock:session:v1",
} as const;

type Listener = () => void;
const listeners = new Map<string, Set<Listener>>();

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function readMockJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) return structuredClone(fallback);
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return structuredClone(fallback);
    }
    return JSON.parse(raw) as T;
  } catch {
    return structuredClone(fallback);
  }
}

export function writeMockJson<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    throw new RepositoryError(
      "STORAGE_QUOTA",
      "Browser storage is full. Try using smaller images or removing unused draft items.",
      error
    );
  }
  const set = listeners.get(key);
  if (set) {
    for (const cb of set) {
      cb();
    }
  }
}

export function removeMockKey(key: string): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(key);
  const set = listeners.get(key);
  if (set) {
    for (const cb of set) {
      cb();
    }
  }
}

export function subscribeMockKey(key: string, callback: Listener): () => void {
  if (!listeners.has(key)) {
    listeners.set(key, new Set());
  }
  listeners.get(key)!.add(callback);

  const onStorage = (event: StorageEvent) => {
    if (event.key === key || event.key === null) {
      callback();
    }
  };

  if (isBrowser()) {
    window.addEventListener("storage", onStorage);
  }

  return () => {
    listeners.get(key)?.delete(callback);
    if (isBrowser()) {
      window.removeEventListener("storage", onStorage);
    }
  };
}

/** Tiny async delay so loading states are observable in mock mode without feeling sluggish. */
export async function mockTick(ms = 40): Promise<void> {
  if (!isBrowser() || ms <= 0) return;
  await new Promise((resolve) => setTimeout(resolve, ms));
}
