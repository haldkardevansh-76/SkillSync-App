/**
 * understand.ts — reads what a person wrote (role, stack, likes, goals)
 * the way a careful human would:
 *
 *  - whole-word / whole-phrase matching (never substrings:
 *    "building" ≠ "ui", "html" ≠ "ml", "capital" ≠ "api")
 *  - fuzzy matching for typos ("pythom", "javascrpt", "machne learning")
 *  - negation ("don't like frontend", "no more maintenance")
 *  - comparisons ("prefer backend over frontend", "more ML than design")
 *  - current skills ("I use React daily") vs desired skills
 *    ("I want to learn machine learning")
 *  - natural phrases ("crunching numbers" → data, "apps for phones" → mobile)
 *  - experience written in words ("two years", "final year", "senior")
 *
 * Deterministic, in-browser, no network — like a small, opinionated parser.
 */

export function tokensOf(text: string): string[] {
  return text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
}

function editDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 2) return 99;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

function tokenEq(a: string, b: string, fuzzy: boolean): boolean {
  if (a === b) return true;
  if (!fuzzy) return false;
  if (a.length >= 5 && b.length >= 5 && editDistance(a, b) <= 1) return true;
  if (a.length >= 8 && b.length >= 8 && editDistance(a, b) <= 2) return true;
  return false;
}

/** Start indices where the phrase occurs (whole tokens, optionally fuzzy). */
function findMatches(tokens: string[], phrase: string, fuzzy = false): number[] {
  const p = tokensOf(phrase);
  const out: number[] = [];
  if (p.length === 0 || p.length > tokens.length) return out;
  outer: for (let i = 0; i <= tokens.length - p.length; i++) {
    for (let j = 0; j < p.length; j++) {
      if (!tokenEq(tokens[i + j], p[j], fuzzy)) continue outer;
    }
    out.push(i);
  }
  return out;
}

export function hasPhrase(tokens: string[], phrase: string, fuzzy = false): boolean {
  return findMatches(tokens, phrase, fuzzy).length > 0;
}

/* ------------------------------------------------------------------ negation */

const NEGATORS = new Set([
  'not', 'no', 'never', 'avoid', 'avoids', 'avoiding', 'hate', 'hates', 'hated',
  'dislike', 'dislikes', 'disliked', 'less', 'fewer', 'stop', 'stopped', 'quit',
  'without', 'rarely', 'tired', 'sick', 'against', 'don', 'dont', 'doesn', 'isn',
]);

function isNegatedAt(tokens: string[], idx: number): boolean {
  const from = Math.max(0, idx - 5);
  for (let i = from; i < idx; i++) {
    if (NEGATORS.has(tokens[i])) return true;
  }
  return false;
}

/* ------------------------------------------------------------- stack signals */

export const STACK_LABELS: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  data: 'Data & ML',
  fullstack: 'Full-Stack',
  devops: 'DevOps / Cloud',
  mobile: 'Mobile',
};

const STACK_PRIORITY = ['frontend', 'backend', 'data', 'devops', 'mobile', 'fullstack'];

const STACK_KEYWORDS: Record<string, string[]> = {
  frontend: [
    'frontend', 'front end', 'ui', 'ux', 'react', 'angular', 'vue', 'javascript', 'typescript',
    'html', 'css', 'next js', 'tailwind', 'sass', 'webpack',
    // natural language
    'what users see', 'user interface', 'web pages', 'landing pages', 'making websites',
    'web apps', 'look and feel', 'screens users', 'beautiful websites',
  ],
  backend: [
    'backend', 'back end', 'api', 'apis', 'server side', 'node', 'nodejs', 'express', 'django',
    'flask', 'spring', 'java', 'golang', 'ruby', 'rails', 'php', 'laravel', 'dotnet',
    'postgres', 'postgresql', 'mysql', 'mongodb', 'redis', 'graphql', 'rest', 'microservices', 'fastapi',
    // natural language
    'behind the scenes', 'business logic', 'powering the app', 'systems behind',
    'logic behind the app', 'serving data',
  ],
  data: [
    'data', 'analyst', 'analytics', 'machine learning', 'ml', 'ai', 'artificial intelligence',
    'python', 'pandas', 'numpy', 'sql', 'excel', 'power bi', 'tableau', 'statistics', 'etl',
    'bigquery', 'snowflake', 'data science', 'data scientist',
    // natural language
    'crunching numbers', 'dashboards', 'charts', 'reports', 'insights', 'spreadsheets',
    'making sense of data', 'visualizing data', 'visualising data', 'metrics', 'data story',
  ],
  fullstack: ['fullstack', 'full stack', 'mern', 'mean', 'end to end', 'whole product', 'idea to launch', 'software', 'developer', 'programming', 'programmer', 'coding', 'development'],
  devops: [
    'devops', 'dev ops', 'cloud', 'infrastructure', 'infra', 'docker', 'kubernetes', 'k8s',
    'aws', 'amazon web services', 'azure', 'gcp', 'google cloud', 'terraform', 'ci cd',
    'jenkins', 'ansible', 'sre', 'site reliability', 'deploying', 'deployments',
    // natural language
    'keeping the site online', 'keeping servers', 'automation', 'pipelines', 'why the site is down', 'uptime',
  ],
  mobile: [
    'mobile', 'android', 'ios', 'flutter', 'react native', 'swift', 'kotlin', 'android studio',
    // natural language
    'phone apps', 'apps for phones', 'mobile applications', 'android apps', 'ios apps',
  ],
};

/* ------------------------------------------------------------------- skills */

interface SkillPattern {
  label: string;
  phrases: string[];
}

const SKILL_PATTERNS: SkillPattern[] = [
  { label: 'React', phrases: ['react', 'reactjs'] },
  { label: 'TypeScript', phrases: ['typescript'] },
  { label: 'JavaScript', phrases: ['javascript'] },
  { label: 'HTML/CSS', phrases: ['html', 'css'] },
  { label: 'Node.js', phrases: ['node', 'nodejs', 'express'] },
  { label: 'Python', phrases: ['python'] },
  { label: 'Pandas/NumPy', phrases: ['pandas', 'numpy'] },
  { label: 'SQL', phrases: ['sql', 'mysql', 'postgresql', 'postgres'] },
  { label: 'Java', phrases: ['java'] },
  { label: 'Go', phrases: ['golang'] },
  { label: 'C#', phrases: [] },
  { label: 'PHP', phrases: ['php', 'laravel'] },
  { label: 'Flutter', phrases: ['flutter', 'dart'] },
  { label: 'Android', phrases: ['android', 'kotlin'] },
  { label: 'iOS / Swift', phrases: ['ios', 'swift'] },
  { label: 'Figma / UI-UX', phrases: ['figma', 'ux', 'ui', 'ui design', 'ui ux'] },
  { label: 'Excel', phrases: ['excel', 'spreadsheet', 'spreadsheets'] },
  { label: 'Power BI', phrases: ['power bi', 'powerbi'] },
  { label: 'Tableau', phrases: ['tableau'] },
  { label: 'Machine Learning', phrases: ['machine learning', 'deep learning', 'tensorflow', 'pytorch'] },
  { label: 'Docker', phrases: ['docker'] },
  { label: 'Kubernetes', phrases: ['kubernetes', 'k8s'] },
  { label: 'AWS', phrases: ['aws', 'amazon web services'] },
  { label: 'Azure', phrases: ['azure'] },
  { label: 'GCP', phrases: ['gcp', 'google cloud'] },
  { label: 'Terraform', phrases: ['terraform', 'pulumi'] },
  { label: 'CI/CD', phrases: ['ci cd', 'cicd', 'jenkins', 'github actions'] },
  { label: 'Git', phrases: ['git', 'github', 'gitlab'] },
  { label: 'Linux', phrases: ['linux', 'bash', 'shell scripting'] },
  { label: 'MongoDB', phrases: ['mongodb', 'mongo'] },
  { label: 'GraphQL', phrases: ['graphql'] },
  { label: 'Kafka', phrases: ['kafka'] },
  { label: 'System Design', phrases: ['system design', 'scalable systems', 'system architecture'] },
];

const DESIRED_CUES = new Set([
  'learn', 'learning', 'want', 'wants', 'wanted', 'wish', 'into', 'interested', 'interest',
  'goal', 'goals', 'aim', 'aiming', 'hope', 'hoping', 'try', 'trying', 'start', 'starting',
  'explore', 'exploring', 'move', 'moving', 'switch', 'switching', 'change', 'changing',
  'become', 'becoming', 'prepare', 'preparing', 'study', 'studying', 'future', 'love',
]);

const CURRENT_CUES = new Set([
  'use', 'using', 'used', 'know', 'knows', 'experience', 'experienced', 'familiar',
  'work', 'working', 'worked', 'built', 'building', 'build', 'develop', 'developing',
  'created', 'create', 'daily', 'regularly', 'skilled', 'proficient', 'handle', 'handling',
]);

type SkillVerdict = 'current' | 'desired' | 'ruledOut' | 'mention';

function classifySkill(field: 'role' | 'stack' | 'likes' | 'wants', tokens: string[], idx: number): SkillVerdict {
  if (isNegatedAt(tokens, idx)) return 'ruledOut';
  const window = tokens.slice(Math.max(0, idx - 5), idx);
  const hasDesired = window.some((t) => DESIRED_CUES.has(t));
  const hasCurrent = window.some((t) => CURRENT_CUES.has(t));
  if (field === 'stack') return 'current';
  if (field === 'wants') return 'desired';
  if (field === 'role') return hasDesired ? 'desired' : 'current';
  // likes
  if (hasDesired && !hasCurrent) return 'desired';
  if (hasCurrent) return 'current';
  return hasDesired ? 'desired' : 'mention';
}

/* --------------------------------------------------------------------- goals */

const GOAL_PATTERNS: { label: string; phrases: string[] }[] = [
  { label: 'move into ML / AI', phrases: ['machine learning', 'ml', 'artificial intelligence', 'ai', 'data science'] },
  { label: 'more ownership', phrases: ['ownership', 'own product', 'lead projects', 'leading teams'] },
  { label: 'less maintenance', phrases: ['less maintenance', 'no more maintenance', 'tired of maintenance'] },
  { label: 'architecture & scale', phrases: ['architecture', 'system design', 'scalable', 'scale'] },
  { label: 'UI / design work', phrases: ['ui', 'ux', 'design', 'designing'] },
  { label: 'cloud / infra', phrases: ['cloud', 'infrastructure', 'devops', 'deployment'] },
  { label: 'backend APIs', phrases: ['api', 'apis', 'backend'] },
  { label: 'data work', phrases: ['data', 'analytics', 'dashboards'] },
  { label: 'mobile apps', phrases: ['mobile', 'android', 'ios', 'flutter'] },
];

function extractGoals(tokens: string[]): string[] {
  return GOAL_PATTERNS.filter((g) => {
    const idxs = g.phrases.flatMap((p) => findMatches(tokens, p, true));
    // goals are negated only by explicit not/no/never right before them
    return idxs.some((i) => {
      const win = tokens.slice(Math.max(0, i - 4), i);
      return !win.some((t) => t === 'not' || t === 'no' || t === 'never');
    });
  }).map((g) => g.label);
}

/* ---------------------------------------------------------- years & level */

const NUMBER_WORDS: Record<string, number> = {
  a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8,
  nine: 9, ten: 10, eleven: 11, twelve: 12, couple: 2, few: 3,
};

function parseYearsFromText(tokens: string[]): number | null {
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    const next = tokens[i + 1] ?? '';
    if ((next === 'year' || next === 'years' || next === 'yr' || next === 'yrs') && /^\d+$/.test(t)) {
      const n = Number(t);
      if (n >= 0 && n <= 60) return n;
    }
    if ((next === 'year' || next === 'years' || next === 'yr' || next === 'yrs') && NUMBER_WORDS[t] !== undefined) {
      return NUMBER_WORDS[t];
    }
    if (t === 'months' || t === 'month') {
      const prev = tokens[i - 1] ?? '';
      if (/^\d+$/.test(prev)) return Math.round(Number(prev) / 12 * 10) / 10;
    }
  }
  return null;
}

function inferLevel(tokens: string[], years: number | null): string | null {
  const fresherCue = hasPhrase(tokens, 'final year') || hasPhrase(tokens, 'just graduated') ||
    hasPhrase(tokens, 'recent graduate') || hasPhrase(tokens, 'fresh graduate') ||
    hasPhrase(tokens, 'new graduate') || hasPhrase(tokens, 'recently graduated') ||
    hasPhrase(tokens, 'fresher') || hasPhrase(tokens, 'just passed');
  const seniorCue = hasPhrase(tokens, 'senior') || hasPhrase(tokens, 'staff engineer') ||
    hasPhrase(tokens, 'principal') || hasPhrase(tokens, 'team lead');
  if (years !== null) {
    if (fresherCue || years === 0) return 'Fresher / student';
    if (years <= 1) return 'Fresher';
    if (years <= 3) return 'Junior';
    if (years <= 6) return 'Mid-level';
    return 'Senior';
  }
  if (fresherCue) return 'Fresher / student';
  if (seniorCue) return 'Senior';
  return null;
}

/* ------------------------------------------------------------ plausibility */

/** Is this token plausibly an English/tech word (vs keyboard mash)? */
export function isPlausibleToken(tok: string): boolean {
  if (!/[a-z]/.test(tok)) return false;
  if (tok.length <= 2) return /[aeiouy]/.test(tok);
  if (tok.length >= 5 && new Set(tok).size <= 2) return false; // aaaaa, ababab
  if (tok.length >= 5 && 'qwertyuiopasdfghjklzxcvbnm'.includes(tok)) return false; // keyboard rows
  const vowels = (tok.match(/[aeiouy]/g) ?? []).length;
  if (vowels === 0) return false; // ffghj, fhgcfvfhj
  if (vowels / tok.length < 0.18) return false;
  return true;
}

export function textPlausibility(text: string): { ratio: number; tokens: string[] } {
  const tokens = tokensOf(text).filter((t) => t.length >= 3);
  if (tokens.length === 0) return { ratio: 0, tokens };
  const plausible = tokens.filter(isPlausibleToken).length;
  return { ratio: plausible / tokens.length, tokens };
}

/* ------------------------------------------------------------- main entry */

export interface UnderstandingFields {
  role: string;
  stack: string;
  likes: string;
  wants: string;
  years?: string;
}

export interface Understanding {
  stackId: string;
  scores: Record<string, number>;
  currentSkills: string[];
  desiredSkills: string[];
  mentionedSkills: string[];
  goals: string[];
  ruledOutStacks: string[];
  ruledOutSkills: string[];
  years: number | null;
  level: string | null;
}

export function understandText(fields: UnderstandingFields): Understanding {
  const fieldTokens: { name: 'role' | 'stack' | 'likes' | 'wants'; tokens: string[]; weight: number }[] = [
    { name: 'role', tokens: tokensOf(fields.role), weight: 3 },
    { name: 'stack', tokens: tokensOf(fields.stack), weight: 2 },
    { name: 'likes', tokens: tokensOf(fields.likes), weight: 1 },
    { name: 'wants', tokens: tokensOf(fields.wants), weight: 2 },
  ];

  const scores: Record<string, number> = {};
  const negatedStacks = new Set<string>();

  for (const [stackId, keywords] of Object.entries(STACK_KEYWORDS)) {
    let score = 0;
    for (const kw of keywords) {
      const bonus = kw.includes(' ') ? 2 : 1;
      for (const f of fieldTokens) {
        for (const idx of findMatches(f.tokens, kw, true)) {
          if (isNegatedAt(f.tokens, idx)) {
            score -= f.weight * 3;
            negatedStacks.add(stackId);
          } else {
            // a stated direction in "wants" ("want to learn X", "move into X")
            // counts extra — it is where the person is heading, not just where they are
            const cueWindow = f.tokens.slice(Math.max(0, idx - 5), idx);
            const wantsBoost = f.name === 'wants' && cueWindow.some((t) => DESIRED_CUES.has(t)) ? 1.5 : 1;
            score += f.weight * bonus * wantsBoost;
          }
        }
      }
    }
    scores[stackId] = score;
  }

  // comparisons: "prefer X over Y", "more X than Y", "rather X than Y"
  const boostFromWindow = (tokens: string[], from: number, to: number, delta: number) => {
    const seen = new Set<string>();
    for (const [stackId, keywords] of Object.entries(STACK_KEYWORDS)) {
      for (const kw of keywords) {
        const hits = findMatches(tokens, kw, true).some((i) => i >= from && i < to);
        if (hits && !seen.has(stackId)) {
          scores[stackId] = (scores[stackId] ?? 0) + delta;
          seen.add(stackId);
        }
      }
    }
  };
  for (const f of fieldTokens) {
    const t = f.tokens;
    for (let i = 0; i < t.length; i++) {
      if (t[i] === 'prefer' || t[i] === 'prefers' || t[i] === 'favor' || t[i] === 'favour' || t[i] === 'favors') {
        boostFromWindow(t, i + 1, Math.min(t.length, i + 6), 4);
      }
      if (t[i] === 'than' || (t[i] === 'over' && (t[i - 1] === 'more' || t[i - 1] === 'prefer' || t[i - 1] === 'prefers'))) {
        boostFromWindow(t, Math.max(0, i - 6), i, 4);
        boostFromWindow(t, i + 1, Math.min(t.length, i + 7), -4);
      }
    }
  }

  let stackId = 'fullstack';
  let best = -Infinity;
  for (const id of STACK_PRIORITY) {
    const s = scores[id] ?? 0;
    if (s > best) {
      best = s;
      stackId = id;
    }
  }
  if (best <= 0) stackId = 'fullstack';

  // skills: current vs desired vs ruled out (per field context)
  const current = new Set<string>();
  const desired = new Set<string>();
  const ruledOutSkills = new Set<string>();
  const mentioned = new Set<string>();

  const classifyRawField = (field: 'role' | 'stack' | 'likes' | 'wants', raw: string, label: string) => {
    const tokens = tokensOf(raw);
    let idx = 0;
    if (/c#/i.test(raw)) idx = Math.max(0, tokens.indexOf('c'));
    else return;
    const v = classifySkill(field, tokens, idx);
    mentioned.add(label);
    if (v === 'current') current.add(label);
    else if (v === 'desired') desired.add(label);
    else if (v === 'ruledOut') ruledOutSkills.add(label);
  };

  for (const sp of SKILL_PATTERNS) {
    if (sp.label === 'C#') {
      for (const f of fieldTokens) classifyRawField(f.name, fields[f.name], sp.label);
      continue;
    }
    for (const f of fieldTokens) {
      for (const phrase of sp.phrases) {
        for (const idx of findMatches(f.tokens, phrase, true)) {
          mentioned.add(sp.label);
          const v = classifySkill(f.name, f.tokens, idx);
          if (v === 'current') current.add(sp.label);
          else if (v === 'desired') desired.add(sp.label);
          else if (v === 'ruledOut') ruledOutSkills.add(sp.label);
        }
      }
    }
  }
  // current wins over desired when both seen
  for (const s of current) desired.delete(s);
  for (const s of ruledOutSkills) {
    current.delete(s);
    desired.delete(s);
    mentioned.delete(s);
  }

  // No stack keyword scored, but a named skill still implies a stack (e.g. only "Figma").
  if (best <= 0) {
    const HINTS: [string, string][] = [
      ['Figma / UI-UX', 'frontend'], ['React', 'frontend'], ['JavaScript', 'frontend'],
      ['HTML/CSS', 'frontend'], ['TypeScript', 'frontend'],
      ['Node.js', 'backend'], ['Java', 'backend'], ['Go', 'backend'], ['PHP', 'backend'],
      ['Python', 'data'], ['Pandas/NumPy', 'data'], ['SQL', 'data'], ['Excel', 'data'],
      ['Power BI', 'data'], ['Tableau', 'data'], ['Machine Learning', 'data'],
      ['Docker', 'devops'], ['Kubernetes', 'devops'], ['AWS', 'devops'],
      ['Azure', 'devops'], ['GCP', 'devops'], ['Terraform', 'devops'],
      ['Flutter', 'mobile'], ['Android', 'mobile'], ['iOS / Swift', 'mobile'],
    ];
    for (const label of [...current, ...desired, ...mentioned]) {
      const hint = HINTS.find(([skill]) => skill === label);
      if (hint) {
        stackId = hint[1];
        break;
      }
    }
  }

  const allTokens = fieldTokens.flatMap((f) => f.tokens);
  const explicitYears = fields.years?.trim() ? Number(fields.years) : null;
  const years = explicitYears !== null && Number.isFinite(explicitYears) ? explicitYears : parseYearsFromText(allTokens);

  return {
    stackId,
    scores,
    currentSkills: [...current],
    desiredSkills: [...desired],
    mentionedSkills: [...mentioned],
    goals: extractGoals([...tokensOf(fields.likes), ...tokensOf(fields.wants)]),
    ruledOutStacks: [...negatedStacks].filter((s) => s !== stackId).map((s) => STACK_LABELS[s] ?? s),
    ruledOutSkills: [...ruledOutSkills],
    years,
    level: inferLevel(allTokens, years),
  };
}
