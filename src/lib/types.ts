export type Kind = 'school' | 'college' | 'govt' | 'job' | 'international';
export type Phase = 'foundation' | 'core' | 'practice' | 'portfolio';
export type Level = 'basic' | 'working' | 'advanced';

export interface Resource {
  name: string;
  url: string;
  note?: string;
}

export interface Topic {
  id: string;
  name: string;
  phase: Phase;
  hours: number;
  importance: 1 | 2 | 3;
  why: string;
  res?: Resource;
  /** Name of a topic in the same target that should come before this one. */
  afterName?: string;
  /** If this known topic is already strong, this topic is the most credible first step. */
  bridge?: string;
  /** Individual chapters / sub-topics within this topic for granular progress tracking. */
  subtopics?: string[];
}

export interface Opportunity {
  name: string;
  provider: string;
  url: string;
  window: string;
  note: string;
  timeSensitive?: boolean;
}

export interface Eligibility {
  minAge: number;
  maxAge: number;
  education: string;
  note: string;
}

export interface Target {
  id: string;
  name: string;
  kind: Kind;
  group: string;
  subtitle: string;
  blurb: string;
  topics: Topic[];
  opps: Opportunity[];
  eligibility?: Eligibility;
}

export interface Profile {
  age: number | '';
  stage: string;
  stageDetail: string;
  targetId: string;
  /** topicId → level (basic/working/advanced) for coarse-grained knowledge */
  known: Record<string, Level>;
  /** topicId → array of subtopic names the user has already learned */
  knownSubtopics: Record<string, string[]>;
  hoursPerDay: number;
  /** Optional cap: fit the schedule into this many weeks */
  maxWeeks?: number;
  createdAt: string;
}

export interface ChosenTopic {
  topic: Topic;
  level: Level | null;
  remainingHours: number;
  skipped: boolean;
}

export interface WeekItem {
  topicId: string;
  name: string;
  phase: Phase;
  hours: number;
  part?: string;
  res?: Resource;
  why: string;
  subtopics?: string[];
  doneSubtopics?: string[];
}

export interface Week {
  n: number;
  start: string;
  end: string;
  items: WeekItem[];
  hours: number;
  sunday: number;
}

export interface Plan {
  target: Target;
  profile: Profile;
  generatedAt: string;
  weeklyHours: number;
  studyHours: number;
  totalRemaining: number;
  weeks: Week[];
  startHere: ChosenTopic | null;
  order: ChosenTopic[];
  known: ChosenTopic[];
  readiness: number;
  band: string;
  coverage: string;
  notes: string[];
}
