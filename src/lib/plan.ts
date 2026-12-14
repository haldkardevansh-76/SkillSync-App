import type { ChosenTopic, Level, Plan, Profile, Target, Week, WeekItem } from './types';

export const LEVEL_FACTOR: Record<Level, number> = { basic: 0.45, working: 0.72, advanced: 1 };
const LEVEL_LEFT: Record<Level, number> = { basic: 0.72, working: 0.4, advanced: 0 };
export const LEVEL_LABEL: Record<Level, string> = {
  basic: 'Basic',
  working: 'Working',
  advanced: 'Advanced',
};

export const roundHalf = (n: number) => Math.round(n * 2) / 2;

export function bandFor(pct: number): string {
  if (pct >= 85) return 'Nearly there';
  if (pct >= 65) return 'Intermediate';
  if (pct >= 40) return 'Confident beginner';
  if (pct >= 18) return 'Building foundations';
  return 'Starting out';
}

export function mondayAfter(iso: string): Date {
  const d = new Date(iso);
  const day = d.getDay();
  let add = (8 - day) % 7;
  if (add === 0) add = 7;
  const out = new Date(d);
  out.setDate(d.getDate() + add);
  out.setHours(0, 0, 0, 0);
  return out;
}

const addDays = (d: Date, n: number) => {
  const out = new Date(d);
  out.setDate(d.getDate() + n);
  return out;
};

export const short = (d: Date) =>
  d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
export const long = (d: Date) =>
  d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

export const fmtDateTime = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

export function reasonFor(item: ChosenTopic, knownByName: Map<string, Level>): string {
  const { topic } = item;
  if (topic.bridge && knownByName.has(topic.bridge)) {
    return `You already know ${topic.bridge.split(' · ')[0]}. This is the easiest next step because it connects what you know to what this goal needs.`;
  }
  if (topic.afterName && knownByName.has(topic.afterName)) {
    return `This comes right after ${topic.afterName.split(' · ')[0]}, which you already know. Learning this next will feel more natural and less confusing.`;
  }
  return topic.why;
}

export function buildPlan(target: Target, profile: Profile): Plan {
  const chosen: ChosenTopic[] = target.topics.map((topic) => {
    const level = profile.known[topic.id] ?? null;
    const skipped = level === 'advanced';

    // If the topic has subtopics and the user has checked some,
    // calculate remaining hours based on the percentage not yet done.
    let remaining: number;
    if (topic.subtopics && topic.subtopics.length > 0) {
      const knownSubs = profile.knownSubtopics[topic.id] ?? [];
      const pctDone = knownSubs.length / topic.subtopics.length;
      if (pctDone >= 1) {
        remaining = 0;
      } else {
        remaining = roundHalf(topic.hours * (1 - pctDone));
      }
    } else {
      remaining = skipped
        ? 0
        : roundHalf(topic.hours * (level ? LEVEL_LEFT[level] : 1));
    }
    return { topic, level, remainingHours: remaining, skipped };
  });

  const knownByName = new Map<string, Level>();
  chosen.forEach((c) => {
    if (c.level) knownByName.set(c.topic.name, c.level);
  });

  const weight = target.topics.reduce((s, t) => s + t.importance, 0);
  const score = chosen.reduce(
    (s, c) => s + c.topic.importance * (c.level ? LEVEL_FACTOR[c.level] : 0),
    0
  );
  const readiness = weight ? Math.round((score / weight) * 100) : 0;

  const remaining = chosen.filter((c) => !c.skipped && c.remainingHours > 0);
  const totalRemaining = roundHalf(remaining.reduce((s, c) => s + c.remainingHours, 0));

  const bridged =
    remaining.find((c) => c.topic.bridge && knownByName.has(c.topic.bridge)) ?? null;
  const adjacent =
    remaining.find((c) => c.topic.afterName && knownByName.has(c.topic.afterName)) ?? null;
  const startHere = bridged ?? adjacent ?? remaining[0] ?? null;

  const order = startHere
    ? [startHere, ...remaining.filter((c) => c.topic.id !== startHere.topic.id)]
    : [];

  const daily = Math.min(10, Math.max(0.5, profile.hoursPerDay || 1));
  let studyHours = roundHalf(daily * 6);
  let weeklyHours = roundHalf(studyHours + 3);
  const maxWeeks = profile.maxWeeks && profile.maxWeeks > 0 ? Math.floor(profile.maxWeeks) : undefined;
  if (maxWeeks && totalRemaining > 0) {
    const neededWeekly = totalRemaining / maxWeeks;
    if (neededWeekly > weeklyHours) {
      // Fit into max weeks by increasing pace (kept transparent in notes)
      weeklyHours = roundHalf(neededWeekly);
      studyHours = roundHalf(Math.max(0.5, weeklyHours - 3));
    }
  }

  const weeks: Week[] = [];
  const firstMonday = mondayAfter(profile.createdAt);
  let items: WeekItem[] = [];
  let used = 0;
  let n = 1;

  const closeWeek = () => {
    if (!items.length) return;
    const start = addDays(firstMonday, (n - 1) * 7);
    weeks.push({
      n,
      start: short(start),
      end: short(addDays(start, 6)),
      items,
      hours: roundHalf(used),
      sunday: 3,
    });
    items = [];
    used = 0;
    n += 1;
  };

  for (const entry of order) {
    let left = entry.remainingHours;
    const totalParts = Math.max(1, Math.ceil(left / studyHours));
    let part = 1;
    while (left > 0.01) {
      const room = studyHours - used;
      if (room <= 0.01) {
        closeWeek();
        continue;
      }
      const take = Math.min(left, room);
      items.push({
        topicId: entry.topic.id,
        name: entry.topic.name,
        phase: entry.topic.phase,
        hours: roundHalf(take),
        part: totalParts > 1 ? `Part ${part}/${totalParts}` : undefined,
        res: entry.topic.res,
        why: entry.topic.why,
        subtopics: entry.topic.subtopics,
        doneSubtopics: entry.topic.subtopics ? (profile.knownSubtopics[entry.topic.id] ?? []) : undefined,
      });
      used += take;
      left -= take;
      if (take >= room - 0.01 && left > 0.01) {
        closeWeek();
        part += 1;
      }
    }
  }
  closeWeek();

  const knownStrong = chosen.filter((c) => c.level === 'advanced');
  const notes: string[] = [];
  if (maxWeeks && totalRemaining > 0) {
    const naturalWeeks = Math.ceil(totalRemaining / roundHalf(Math.min(10, Math.max(0.5, profile.hoursPerDay || 1)) * 6 + 3));
    if (naturalWeeks > maxWeeks) {
      notes.push(`You set a max of ${maxWeeks} weeks. To fit the plan, the schedule pace was increased to about ${weeklyHours}h/week (including Sunday). If this feels heavy, increase max weeks.`);
    } else {
      notes.push(`Max weeks set to ${maxWeeks}. Your current pace fits within this limit.`);
    }
  }

  if (!remaining.length) {
    notes.push('Every topic is already at least partially covered — use the Sunday blocks to keep them warm.');
  }
  if (weeks.length > 26) {
    notes.push(
      `At ${weeklyHours}h a week this runs ${weeks.length} weeks. Adding one hour a day would remove about ${Math.ceil(
        totalRemaining / weeklyHours - totalRemaining / (weeklyHours + 6)
      )} weeks.`
    );
  }
  if (daily >= 6) {
    notes.push('That is a demanding pace. Keep the Sunday block as recovery, not as extra syllabus.');
  }
  if (target.eligibility && typeof profile.age === 'number') {
    const { minAge, maxAge } = target.eligibility;
    if (profile.age < minAge || profile.age > maxAge) {
      notes.push(
        `Your age (${profile.age}) is outside the typical ${minAge}–${maxAge} band for this exam. Category relaxations may apply — check the official notification before you commit.`
      );
    } else {
      notes.push(`Your age (${profile.age}) is inside the typical ${minAge}–${maxAge} band for this exam.`);
    }
  }

  return {
    target,
    profile,
    generatedAt: new Date().toISOString(),
    weeklyHours,
    studyHours,
    totalRemaining,
    weeks,
    startHere,
    order,
    known: knownStrong,
    readiness,
    band: bandFor(readiness),
    coverage: `${chosen.filter((c) => c.level).length} of ${target.topics.length} topics already started`,
    notes,
  };
}

export function targetTopicsText(target: Target): string {
  return target.topics.map((t) => `- [ ] ${t.name} (${t.hours}h)`).join('\n');
}
