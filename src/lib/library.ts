import { TARGETS } from '../data/catalogue';
import type { Target, Topic } from './types';

const VERSION_KEY = 'ss.library.version.v1';
const ADDITIONS_KEY = 'ss.library.additions.v1';
const INDEXED_KEY = 'ss.library.indexed.v1';

export interface Addition {
  targetId: string;
  topics: Topic[];
}

export interface Manifest {
  version: string;
  updatedAt: string;
  note?: string;
  additions: Addition[];
}

export const BUNDLED_VERSION = '1.0.0';

export function loadCache(): { version: string; additions: Addition[] } {
  try {
    const version = localStorage.getItem(VERSION_KEY) ?? BUNDLED_VERSION;
    const additions = JSON.parse(localStorage.getItem(ADDITIONS_KEY) ?? '[]') as Addition[];
    return { version, additions: Array.isArray(additions) ? additions : [] };
  } catch {
    return { version: BUNDLED_VERSION, additions: [] };
  }
}

export function withAdditions(base: Target[], additions: Addition[]): Target[] {
  if (!additions.length) return base;
  const byTarget = new Map(additions.map((a) => [a.targetId, a.topics]));
  return base.map((t) => {
    const extra = byTarget.get(t.id);
    if (!extra?.length) return t;
    const existing = new Set(t.topics.map((x) => x.name.toLowerCase()));
    const fresh = extra.filter((x) => !existing.has(x.name.toLowerCase()));
    return fresh.length ? { ...t, topics: [...t.topics, ...fresh] } : t;
  });
}

export function savedAdditions(): Addition[] {
  return loadCache().additions;
}

export function currentTargets(): Target[] {
  return withAdditions(TARGETS, savedAdditions());
}

/** A cheap token index so search never rescans 18 targets on every keystroke. */
export function buildIndex(targets: Target[]): Map<string, string[]> {
  const index = new Map<string, string[]>();
  const add = (token: string, id: string) => {
    if (token.length < 2) return;
    const list = index.get(token) ?? [];
    if (!list.includes(id)) list.push(id);
    index.set(token, list);
  };
  targets.forEach((t) => {
    const words = `${t.name} ${t.group} ${t.subtitle} ${t.kind} ${t.blurb} ${t.topics
      .map((x) => x.name)
      .join(' ')}`
      .toLowerCase()
      .replace(/[^a-z0-9+.# ]/g, ' ')
      .split(/\s+/);
    words.forEach((w) => add(w, t.id));
  });
  try {
    localStorage.setItem(INDEXED_KEY, `${targets.length}:${Date.now()}`);
  } catch {
    /* storage can be full or blocked; the index still works in memory */
  }
  return index;
}

export function searchTargets(
  targets: Target[],
  index: Map<string, string[]>,
  query: string
): Target[] {
  const q = query.trim().toLowerCase();
  if (!q) return targets;
  const tokens = q.split(/\s+/).filter(Boolean);
  const hits = new Map<string, number>();
  tokens.forEach((tok) => {
    for (const [word, ids] of index) {
      if (!word.startsWith(tok)) continue;
      ids.forEach((id) => hits.set(id, (hits.get(id) ?? 0) + 1));
    }
  });
  return targets
    .filter((t) => hits.has(t.id) || t.name.toLowerCase().includes(q))
    .sort((a, b) => (hits.get(b.id) ?? 0) - (hits.get(a.id) ?? 0));
}

export interface RecalibrateResult {
  manifest: Manifest | null;
  version: string;
  added: number;
  targets: Target[];
  online: boolean;
}

export async function fetchManifest(): Promise<Manifest | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 7000);
  try {
    const res = await fetch(`/library/manifest.json?t=${Date.now()}`, {
      signal: ctrl.signal,
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const json = (await res.json()) as Manifest;
    if (!json || !Array.isArray(json.additions) || typeof json.version !== 'string') return null;
    return json;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function mergeManifest(base: Target[], manifest: Manifest): RecalibrateResult {
  const cached = loadCache();
  const known = new Set<string>([
    ...base.flatMap((t) => t.topics.map((x) => x.name.toLowerCase())),
    ...cached.additions.flatMap((a) => a.topics.map((x) => x.name.toLowerCase())),
  ]);
  const incoming = manifest.additions.map((a) => ({
    targetId: a.targetId,
    topics: a.topics.filter((t) => !known.has(t.name.toLowerCase())),
  }));
  const added = incoming.reduce((s, a) => s + a.topics.length, 0);

  if (added > 0) {
    const merged = new Map<string, Topic[]>();
    cached.additions.forEach((a) => merged.set(a.targetId, [...a.topics]));
    incoming.forEach((a) => merged.set(a.targetId, [...(merged.get(a.targetId) ?? []), ...a.topics]));
    const additions = [...merged.entries()].map(([targetId, topics]) => ({ targetId, topics }));
    try {
      localStorage.setItem(ADDITIONS_KEY, JSON.stringify(additions));
      localStorage.setItem(VERSION_KEY, manifest.version);
    } catch {
      /* the merged library still works for this session */
    }
    return {
      manifest,
      version: manifest.version,
      added,
      targets: withAdditions(base, additions),
      online: true,
    };
  }

  try {
    localStorage.setItem(VERSION_KEY, manifest.version);
  } catch {
    /* ignore */
  }
  return { manifest, version: manifest.version, added: 0, targets: base, online: true };
}

export function libraryStats(targets: Target[]) {
  const topics = targets.reduce((s, t) => s + t.topics.length, 0);
  const resources = targets.reduce(
    (s, t) => s + t.topics.filter((x) => x.res).length + t.opps.length,
    0
  );
  return { targets: targets.length, topics, resources };
}
