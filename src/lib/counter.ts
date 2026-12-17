const BASE = 'https://abacus.jasoncameron.dev';
const NS = 'skillsync';
const KEY = 'assessments';
const LOCAL_KEY = 'ss.count.local.v1';
const COUNTED_KEY = 'ss.count.counted.v1';
const REMOTE_CACHE_KEY = 'ss.count.remote.v1';
const TIMEOUT = 8000;

export interface Count {
  value: number;
  remote: boolean;
}

const store = {
  get(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* private mode or full storage: counting must never block the app */
    }
  },
};

const readLocal = () => {
  const n = Number(store.get(LOCAL_KEY) ?? '0');
  return Number.isFinite(n) ? n : 0;
};

const writeLocal = (n: number) => store.set(LOCAL_KEY, String(Math.max(0, n)));

/** Last known shared (remote) value — so every device shows the same number
 *  even when a refresh fails (e.g. slow mobile network), instead of
 *  falling back to a divergent per-device count. */
const readCachedRemote = (): number | null => {
  try {
    const raw = store.get(REMOTE_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { value?: unknown };
    return typeof parsed.value === 'number' && Number.isFinite(parsed.value) && parsed.value >= 0
      ? parsed.value
      : null;
  } catch {
    return null;
  }
};

const writeCachedRemote = (n: number) =>
  store.set(REMOTE_CACHE_KEY, JSON.stringify({ value: n, at: Date.now() }));

async function call(path: string): Promise<number | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT);
  try {
    const res = await fetch(`${BASE}/${path}/${NS}/${KEY}?t=${Date.now()}`, {
      signal: ctrl.signal,
      cache: 'no-store',
      keepalive: path === 'hit',
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { value?: unknown };
    return typeof json.value === 'number' ? json.value : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/** Read the shared counter. Offline fallback is the last known shared value
 *  (same number on every device), not a per-device count. */
export async function readCount(): Promise<Count> {
  const remote = await call('get');
  if (remote !== null) {
    writeCachedRemote(remote);
    if (remote > 0) writeLocal(remote);
    return { value: remote, remote: true };
  }
  const cached = readCachedRemote();
  if (cached !== null) return { value: cached, remote: true };
  return { value: readLocal(), remote: false };
}

/**
 * +1 for the first completed assessment on this device. Repeat roadmaps from
 * the same browser do not inflate the shared "people" count.
 */
export async function bumpCount(): Promise<Count> {
  if (store.get(COUNTED_KEY) === '1') {
    return readCount();
  }
  store.set(COUNTED_KEY, '1');
  const remote = await call('hit');
  if (remote !== null) {
    writeCachedRemote(remote);
    writeLocal(Math.max(readLocal() + 1, remote));
    return { value: remote, remote: true };
  }
  writeLocal(readLocal() + 1);
  const cached = readCachedRemote();
  if (cached !== null) return { value: cached, remote: true };
  return { value: readLocal(), remote: false };
}
