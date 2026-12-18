/**
 * Feedback storage.
 *
 * Two modes, same UI:
 *  - Shared (everyone sees everything): Firestore over its REST API.
 *    Set FB_PROJECT_ID after creating a free Firebase project (see README
 *    of the handoff notes) and a `feedbacks` collection with public-read +
 *    create-only rules. No SDK, no backend server of our own.
 *  - Local (default until configured): localStorage on this device.
 */

export interface FeedbackEntry {
  name: string;
  role: string;
  rating: number; // 1..5
  text: string;
  at: number;
}

/** Fill after creating the free Firebase project. Null = per-browser mode. */
const FB_PROJECT_ID: string | null = null;

const LOCAL_KEY = 'ss.feedbacks.local.v1';
const FS_BASE = (id: string) =>
  `https://firestore.googleapis.com/v1/projects/${id}/databases/(default)/documents/feedbacks`;

function loadLocal(): FeedbackEntry[] {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((f) => f && typeof f.text === 'string') : [];
  } catch {
    return [];
  }
}

function saveLocal(list: FeedbackEntry[]) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(list));
  } catch {
    /* storage full/blocked — feedback still shows for this visit via state */
  }
}

interface FsDoc {
  fields?: Record<string, { stringValue?: string; integerValue?: string; timestampValue?: string }>;
}

function decodeDoc(doc: FsDoc): FeedbackEntry | null {
  const f = doc.fields;
  if (!f?.text?.stringValue || !f?.name?.stringValue) return null;
  return {
    name: f.name.stringValue,
    role: f.role?.stringValue ?? '',
    rating: Math.min(5, Math.max(1, Number(f.rating?.integerValue ?? 5) || 5)),
    text: f.text.stringValue,
    at: f.createdAt?.timestampValue ? Date.parse(f.createdAt.timestampValue) : 0,
  };
}

async function loadRemote(projectId: string): Promise<FeedbackEntry[]> {
  const res = await fetch(`${FS_BASE(projectId)}?pageSize=100`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Firestore read ${res.status}`);
  const json = (await res.json()) as { documents?: FsDoc[] };
  return (json.documents ?? [])
    .map(decodeDoc)
    .filter((f): f is FeedbackEntry => f !== null)
    .sort((a, b) => a.at - b.at);
}

async function saveRemote(projectId: string, entry: FeedbackEntry): Promise<FeedbackEntry[]> {
  const res = await fetch(FS_BASE(projectId), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: {
        name: { stringValue: entry.name },
        role: { stringValue: entry.role },
        rating: { integerValue: String(entry.rating) },
        text: { stringValue: entry.text },
        createdAt: { timestampValue: new Date(entry.at).toISOString() },
      },
    }),
  });
  if (!res.ok) throw new Error(`Firestore write ${res.status}`);
  return loadRemote(projectId);
}

export const FEEDBACK_SHARED = FB_PROJECT_ID !== null;

export async function loadFeedbacks(): Promise<FeedbackEntry[]> {
  if (FB_PROJECT_ID) {
    try {
      return await loadRemote(FB_PROJECT_ID);
    } catch {
      return loadLocal();
    }
  }
  return loadLocal();
}

export function loadFeedbacksSync(): FeedbackEntry[] {
  return loadLocal();
}

export async function saveFeedback(entry: FeedbackEntry): Promise<FeedbackEntry[]> {
  if (FB_PROJECT_ID) {
    try {
      return await saveRemote(FB_PROJECT_ID, entry);
    } catch {
      const list = [...loadLocal(), entry];
      saveLocal(list);
      return list;
    }
  }
  const list = [...loadLocal(), entry];
  saveLocal(list);
  return list;
}
