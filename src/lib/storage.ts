import type { Kind, Plan, Profile } from './types';

const PROFILE_KEY = 'ss.profile.v2';
const PLAN_KEY = 'ss.plan.v2';
const STEP_KEY = 'ss.step.v2';

export function loadProfile(): Profile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Profile;
    if (typeof p !== 'object' || p === null) return null;
    return {
      age: typeof p.age === 'number' ? p.age : '',
      stage: p.stage ?? '',
      stageDetail: p.stageDetail ?? '',
      targetId: p.targetId ?? '',
      known: p.known && typeof p.known === 'object' ? p.known : {},
      knownSubtopics: p.knownSubtopics && typeof p.knownSubtopics === 'object' ? p.knownSubtopics : {},
      hoursPerDay: Number.isFinite(p.hoursPerDay) ? p.hoursPerDay : 2,
      maxWeeks: Number.isFinite((p as any).maxWeeks) && Number((p as any).maxWeeks) > 0 ? Number((p as any).maxWeeks) : undefined,
      createdAt: p.createdAt ?? new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveProfile(profile: Profile) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    /* private mode or full storage: the flow still works in memory */
  }
}

export function loadPlan(): Plan | null {
  try {
    const raw = localStorage.getItem(PLAN_KEY);
    if (!raw) return null;
    const plan = JSON.parse(raw) as Plan;
    return plan && plan.target && Array.isArray(plan.weeks) ? plan : null;
  } catch {
    return null;
  }
}

export function savePlan(plan: Plan) {
  try {
    localStorage.setItem(PLAN_KEY, JSON.stringify(plan));
  } catch {
    /* ignore */
  }
}

export function loadStep(): string | null {
  try {
    return localStorage.getItem(STEP_KEY);
  } catch {
    return null;
  }
}

export function saveStep(step: string) {
  try {
    localStorage.setItem(STEP_KEY, step);
  } catch {
    /* ignore */
  }
}

export function clearAll() {
  const keys: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith('ss.')) keys.push(k);
  }
  keys.forEach((k) => localStorage.removeItem(k));
}

export const profileFrom = (base: Profile, patch: Partial<Profile>): Profile => ({
  ...base,
  ...patch,
});

export const emptyProfile = (): Profile => ({
  age: '',
  stage: '',
  stageDetail: '',
  targetId: '',
  known: {},
  knownSubtopics: {},
  hoursPerDay: 2,
  createdAt: new Date().toISOString(),
});

export const quoteFor = (kind: Kind, seed: string) => {
  const bank: Record<Kind, { text: string; author: string }[]> = {
    school: [
      {
        text: 'Education is the most powerful weapon which you can use to change the world.',
        author: 'Nelson Mandela',
      },
      {
        text: 'It always seems impossible until it is done.',
        author: 'Nelson Mandela',
      },
    ],
    college: [
      {
        text: 'The beautiful thing about learning is that no one can take it away from you.',
        author: 'B.B. King',
      },
      {
        text: 'It always seems impossible until it is done.',
        author: 'Nelson Mandela',
      },
    ],
    govt: [
      {
        text: 'Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.',
        author: 'A.P.J. Abdul Kalam',
      },
      {
        text: 'It always seems impossible until it is done.',
        author: 'Nelson Mandela',
      },
    ],
    job: [
      {
        text: 'You don’t have to be great to start, but you have to start to be great.',
        author: 'Zig Ziglar',
      },
      {
        text: 'It always seems impossible until it is done.',
        author: 'Nelson Mandela',
      },
    ],
    international: [
      {
        text: 'Twenty years from now you will be more disappointed by the things you didn’t do than by the ones you did do.',
        author: 'Mark Twain',
      },
      {
        text: 'The world is a book, and those who do not travel read only one page.',
        author: 'Augustine of Hippo',
      },
    ],
  };
  const list = bank[kind];
  const hash = [...seed].reduce((s, c) => s + c.charCodeAt(0), 0);
  return list[hash % list.length];
};
