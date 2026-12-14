import { useState } from 'react';
import { StepBar } from './Chrome';
import { Icon } from './Icon';
import { AnalyzingPanel, type AnalysisStep } from './Analyzing';

interface RepoInfo {
  name: string;
  language: string;
  stars: number;
  forks: number;
  description: string;
  updated_at: string;
  html_url: string;
}

interface ProjectRec {
  title: string;
  why: string;
  build: string[];
  skills: string[];
}

interface Analysis {
  usernameLabel: string;
  resolvedNote: string;
  isSingleRepo: boolean;
  repos: RepoInfo[];
  topLanguages: string[];
  level: string;
  levelReason: string;
  metrics: { repos: number; stars: number; forks: number; recent90d: number; withDescription: number; hasTests: boolean };
  strengths: string[];
  gaps: string[];
  nextProjects: ProjectRec[];
}

function daysSince(iso: string) {
  return (Date.now() - new Date(iso).getTime()) / 86400000;
}

/** Lookup failure that may carry alternative handles for the user to pick. */
class GhLookupError extends Error {
  suggestions: string[];
  constructor(message: string, suggestions: string[] = []) {
    super(message);
    this.name = 'GhLookupError';
    this.suggestions = suggestions;
  }
}

const normHandle = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Ask GitHub's user search for likely handles, skipping the one we already tried. */
async function searchHandles(base: string, exclude: string): Promise<string[]> {
  const found: string[] = [];
  const queries = [`${base} in:login`, base.replace(/[-_]+/g, ' ')];
  for (const q of queries) {
    if (!q.trim()) continue;
    const res = await fetch(`https://api.github.com/search/users?q=${encodeURIComponent(q)}&per_page=5`);
    if (!res.ok) continue;
    const data = await res.json();
    const items = Array.isArray(data.items) ? data.items : [];
    for (const u of items) {
      const login = String(u.login);
      if (normHandle(login) === normHandle(exclude)) continue;
      if (found.some((f) => f.toLowerCase() === login.toLowerCase())) continue;
      found.push(login);
    }
    if (found.length >= 5) break;
  }
  return found.slice(0, 5);
}


function buildRecommendations(topLanguages: string[], repoCount: number, hasReadmeRatio: number, hasTestsHint: boolean): { level: string; levelReason: string; strengths: string[]; gaps: string[]; nextProjects: ProjectRec[] } {
  const langs = topLanguages.map((l) => l.toLowerCase());
  const hasJS = langs.includes('javascript') || langs.includes('typescript');
  const hasPython = langs.includes('python');
  const hasWeb = hasJS || langs.includes('html') || langs.includes('css');
  const hasBackendSignal = langs.includes('typescript') || langs.includes('javascript') || langs.includes('python') || langs.includes('java') || langs.includes('go');

  let level = 'Intermediate — building consistently';
  let levelReason = 'You have public repos and some consistency, but the profile can be made more hireable with clearer project storytelling and one stronger end-to-end build.';

  if (repoCount <= 1) {
    level = 'Beginner — getting started';
    levelReason = 'Only 1 public repo was found. That means your GitHub does not yet show your full ability. Recruiters need visible proof of work.';
  } else if (repoCount < 4) {
    level = 'Early Intermediate — some proof of work';
    levelReason = 'You have a few repos, which is a good start. The next leap comes from one polished, complete project rather than many small experiments.';
  } else if (topLanguages.length >= 2 && hasReadmeRatio >= 0.4) {
    level = 'Intermediate+ — visible range';
    levelReason = 'You show multiple languages and some documentation. The missing piece is usually a deployed, production-style project with clear impact.';
  }

  const strengths: string[] = [];
  const gaps: string[] = [];

  if (repoCount > 0) strengths.push(`${repoCount} public repo${repoCount === 1 ? '' : 's'} found — you are already shipping publicly.`);
  if (topLanguages.length > 0) strengths.push(`Primary stack signal: ${topLanguages.slice(0, 3).join(', ')}.`);
  if (repoCount === 1) {
    if (hasReadmeRatio >= 1) strengths.push('Your repo has a description — that helps people understand it quickly.');
    else gaps.push('Your repo is missing a clear description/README. Add problem, tech stack, setup, and demo link.');
  } else if (hasReadmeRatio >= 0.5) {
    strengths.push(`Good documentation habit: ${Math.round(hasReadmeRatio * 100)}% of repos include a description.`);
  } else {
    gaps.push('Many repos lack clear descriptions/READMEs. Add problem, tech stack, setup, and demo link.');
  }
  if (repoCount <= 2) gaps.push('Low project count on GitHub. Add 1-2 complete projects to show consistency.');
  if (!hasTestsHint) gaps.push('No obvious testing/CI signal. Even basic tests + GitHub Actions makes projects look professional.');
  gaps.push('If you have private/college projects, publish a sanitized version or case-study repo so your GitHub reflects your real skill.');

  const nextProjects: ProjectRec[] = [];

  if (hasWeb) {
    nextProjects.push({
      title: 'Build & deploy a full-stack CRUD app (end-to-end)',
      why: 'This proves you can handle UI, API, database, and deployment — the most common real-world expectation.',
      build: [
        'Pick a simple domain: task tracker / expense tracker / internship tracker.',
        'Implement auth + CRUD + validation + loading/error states.',
        'Use a real DB (PostgreSQL/MongoDB), deploy frontend+backend, add live demo + README screenshots.',
      ],
      skills: hasJS ? ['React', 'Node/Express', 'DB', 'Deployment'] : ['Frontend', 'Backend', 'DB', 'Deployment'],
    });
  } else if (hasPython) {
    nextProjects.push({
      title: 'Build a data/API project with a real use case',
      why: 'Python repos stand out when they solve a concrete problem and are reproducible.',
      build: [
        'Choose one: REST API (FastAPI) or data analysis dashboard.',
        'Add clean README, sample input/output, and requirements/setup steps.',
        'Include one chart/report or one deployed endpoint + tests.',
      ],
      skills: ['Python', 'APIs/Data', 'Testing', 'Documentation'],
    });
  } else {
    nextProjects.push({
      title: 'Ship one polished “flagship” project',
      why: 'A single complete project is better than many unfinished repos for hiring and internships.',
      build: [
        'Pick one problem you care about and build it end-to-end.',
        'Write a strong README: problem, features, tech, setup, demo.',
        'Deploy it and record a 30-60s demo GIF/video.',
      ],
      skills: ['Problem solving', 'Project structure', 'Documentation', 'Deployment'],
    });
  }

  nextProjects.push({
    title: 'Improve your best existing repo into a portfolio piece',
    why: 'Most profiles improve faster by upgrading one existing repo than starting from scratch.',
    build: [
      'Pick your strongest repo and add a clear README (what it does, tech stack, how to run).',
      'Refactor folder structure, remove dead code, add screenshots/demo link.',
      'Add 3-5 meaningful commits/issues to show maintenance, not just upload.',
    ],
    skills: ['Code quality', 'Communication', 'Git hygiene'],
  });

  if (hasBackendSignal) {
    nextProjects.push({
      title: 'Add tests + CI to one repo',
      why: 'Tests and CI are a strong “ready for team work” signal.',
      build: [
        'Add basic unit tests for core logic and one API/integration test.',
        'Set up GitHub Actions to run tests on push.',
        'Add a status badge and a “How to test” section in README.',
      ],
      skills: ['Testing', 'GitHub Actions', 'Reliability'],
    });
  } else {
    nextProjects.push({
      title: 'Build a small frontend project with real UX states',
      why: 'It shows practical UI skills beyond static pages.',
      build: [
        'Build a small app (notes/bookmarks) with search, filter, and localStorage.',
        'Handle empty/loading/error states and mobile layout.',
        'Deploy on Vercel/Netlify and link it from GitHub.',
      ],
      skills: ['UI', 'State handling', 'Deployment'],
    });
  }

  return { level, levelReason, strengths, gaps, nextProjects: nextProjects.slice(0, 3) };
}

/** Fetch + analyse one profile / repo. Throws with a user-readable message. */
async function analyzeGithub(rawInput: string): Promise<Analysis> {
  const trimmed = rawInput.trim();
  if (!trimmed) throw new Error('Enter a GitHub username or public repo URL.');

  let repos: any[] = [];
  let usernameLabel = trimmed;
  let resolvedNote = '';

  const repoMatch = trimmed.match(/github\.com\/([^\/\s]+)\/([^\/\s#?]+)/i);
  const isRepoUrl = Boolean(repoMatch);

  if (isRepoUrl && repoMatch) {
    const owner = repoMatch[1];
    const repo = repoMatch[2].replace(/\.git$/i, '');
    usernameLabel = `${owner}/${repo}`;
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, { cache: 'no-store' });
    if (res.ok) {
      repos = [await res.json()];
    } else if (res.status === 404) {
      throw new Error(`Repo not found: ${owner}/${repo}. Check spelling and make sure the repo is public.`);
    } else if (res.status === 403) {
      throw new Error('GitHub API rate limit hit (60/hr unauthenticated). Try again later.');
    } else {
      throw new Error(`Could not fetch repo (${res.status}).`);
    }
  } else {
    let username = trimmed;
    const userMatch = trimmed.match(/github\.com\/([^\/\s#?]+)/i);
    if (userMatch) username = userMatch[1];
    username = username.replace(/^@/, '').replace(/\/+$/, '').trim();
    usernameLabel = username;

    let res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100&type=owner`, { cache: 'no-store' });

    if (res.ok) {
      repos = await res.json();

      if (repos.length === 0) {
        // The login exists but has nothing public — the person may use a different handle.
        let displayName = '';
        try {
          const userRes = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { cache: 'no-store' });
          if (userRes.ok) displayName = String((await userRes.json()).name ?? '').trim();
        } catch {
          /* ignore — suggestions are optional */
        }
        const suggestions = displayName ? await searchHandles(displayName, username) : [];
        throw new GhLookupError(
          `GitHub shows "@${username}" with 0 public repos, so there is nothing to analyse.\n` +
            `Private repos are never visible to the public API.` +
            (suggestions.length ? '\nThat may not be the account you meant — pick the right handle below:' : ''),
          suggestions,
        );
      }
    } else if (res.status === 403) {
      throw new Error('GitHub API rate limit hit (60/hr unauthenticated). Try again in a few minutes.');
    } else if (res.status === 404) {
      const suggestions = await searchHandles(username, username);
      if (suggestions.length > 0) {
        throw new GhLookupError(
          `GitHub has no public account called "${username}".\n` +
            `That looks like a display name, not a handle. Pick the matching handle below, or paste a repo URL.`,
          suggestions,
        );
      }
      throw new Error(
        `GitHub's public API returns 404 for "@${username}".\n` +
          `• Open github.com/${username} in an incognito window. If it also 404s there, GitHub is hiding that account from the public API (flagged, suspended or restricted accounts look like this — your own logged-in view still works).\n` +
          `• If it opens normally, use the handle from the URL, not the display name.\n` +
          `• Workaround: paste a specific repo URL instead — https://github.com/<handle>/<repo-name>.`,
      );
    } else {
      throw new Error(`Could not fetch GitHub profile (${res.status}).`);
    }
  }

  if (!Array.isArray(repos) || repos.length === 0) {
    throw new Error(
      `GitHub shows @${usernameLabel} with no public repos.\n` +
        `Private repos are never visible to the public API, so they cannot be counted.\n` +
        `• If you expected repos here, paste one repo URL (https://github.com/owner/repo) and analyze it directly.\n` +
        `• Or compare a friend's profile that has public repos.`,
    );
  }

  const topLangs = new Map<string, number>();
  let totalStars = 0;
  let totalForks = 0;
  let recent90d = 0;
  let withDescription = 0;
  let hasTestsHint = false;

  repos.forEach((r: any) => {
    if (r.language) topLangs.set(r.language, (topLangs.get(r.language) ?? 0) + 1);
    totalStars += r.stargazers_count ?? 0;
    totalForks += r.forks_count ?? 0;
    if (daysSince(r.updated_at) <= 90) recent90d += 1;
    if ((r.description || '').trim().length > 15) withDescription += 1;
    const text = `${r.name || ''} ${r.description || ''} ${(r.topics || []).join(' ')}`.toLowerCase();
    if (/test|jest|pytest|cypress|ci|github actions/.test(text)) hasTestsHint = true;
  });

  const topLanguages = [...topLangs.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([l]) => l);
  const hasReadmeRatio = withDescription / repos.length;
  const rec = buildRecommendations(topLanguages, repos.length, hasReadmeRatio, hasTestsHint);

  return {
    usernameLabel,
    resolvedNote,
    isSingleRepo: isRepoUrl,
    repos: repos.map((r: any) => ({
      name: r.name,
      language: r.language ?? '—',
      stars: r.stargazers_count ?? 0,
      forks: r.forks_count ?? 0,
      description: r.description ?? '',
      updated_at: r.updated_at,
      html_url: r.html_url ?? `https://github.com/${r.full_name || ''}`,
    })),
    topLanguages,
    ...rec,
    metrics: {
      repos: repos.length,
      stars: totalStars,
      forks: totalForks,
      recent90d,
      withDescription,
      hasTests: hasTestsHint,
    },
  };
}

/** 0-100 profile score from public signals only — used for head-to-head comparison. */
function scoreProfile(a: Analysis) {
  const m = a.metrics;
  const docRatio = m.repos ? m.withDescription / m.repos : 0;
  const activeRatio = m.repos ? m.recent90d / m.repos : 0;
  const starPts = Math.min(Math.log10(m.stars + 1) / 2, 1) * 20;
  return Math.round(
    (Math.min(m.repos, 8) / 8) * 20 +
      starPts +
      activeRatio * 20 +
      docRatio * 15 +
      (Math.min(a.topLanguages.length, 4) / 4) * 10 +
      (m.hasTests ? 10 : 0) +
      (Math.min(m.forks, 10) / 10) * 5,
  );
}

function compareRows(a: Analysis, b: Analysis) {
  const rows: { label: string; a: string; b: string; winner: 'a' | 'b' | 'tie' }[] = [];
  const push = (label: string, av: number, bv: number, format?: (n: number) => string) => {
    rows.push({
      label,
      a: format ? format(av) : String(av),
      b: format ? format(bv) : String(bv),
      winner: av === bv ? 'tie' : av > bv ? 'a' : 'b',
    });
  };

  push('Profile score', scoreProfile(a), scoreProfile(b), (n) => `${n}/100`);
  push('Public repos', a.metrics.repos, b.metrics.repos);
  push('Stars', a.metrics.stars, b.metrics.stars);
  push('Forks', a.metrics.forks, b.metrics.forks);
  push('Active in last 90 days', a.metrics.recent90d, b.metrics.recent90d);
  push('Repos with a description', a.metrics.withDescription, b.metrics.withDescription);
  push('Languages used', a.topLanguages.length, b.topLanguages.length);
  push('Tests / CI signal', a.metrics.hasTests ? 1 : 0, b.metrics.hasTests ? 1 : 0, (n) => (n ? 'Yes' : 'No'));

  return rows;
}

function CompareColumn({ analysis, side }: { analysis: Analysis; side: string }) {
  const show = analysis.repos.slice(0, 6);
  const rest = analysis.repos.length - show.length;
  return (
    <div className="cmp-card">
      <span className="kicker">{side}</span>
      <b className="cmp-card-name">@{analysis.usernameLabel}</b>
      <p className="cmp-card-level">{analysis.level}</p>
      {analysis.resolvedNote && <p className="tiny" style={{ color: 'var(--rose)', marginTop: 4 }}>{analysis.resolvedNote}</p>}
      <div className="gh-repos" style={{ marginTop: 10 }}>
        <span className="tiny">
          {analysis.isSingleRepo
            ? 'Repo analyzed'
            : `${analysis.repos.length} public repo${analysis.repos.length === 1 ? '' : 's'}`}
        </span>
        <ul>
          {show.map((r) => (
            <li key={r.name}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
                <b>{r.name}</b>
                <a className="res-link small" href={r.html_url} target="_blank" rel="noreferrer">Open <Icon name="external" size={12} /></a>
              </div>
              <span className="gh-repo-meta">
                {r.language !== '—' && <span className="chip static">{r.language}</span>}
                {r.stars > 0 && <span>★ {r.stars}</span>}
                <span>Updated {new Date(r.updated_at).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </span>
            </li>
          ))}
        </ul>
        {rest > 0 && <span className="tiny">+ {rest} more repo{rest === 1 ? '' : 's'} counted in the score</span>}
      </div>
    </div>
  );
}

function SuggestionPicker({ suggestions, onPick }: { suggestions: string[]; onPick: (handle: string) => void }) {
  if (suggestions.length === 0) return null;
  return (
    <div className="gh-suggest">
      <span className="tiny">Did you mean:</span>
      <div className="gh-suggest-chips">
        {suggestions.map((s) => (
          <button key={s} type="button" className="chip" onClick={() => onPick(s)}>
            @{s}
          </button>
        ))}
      </div>
    </div>
  );
}

export function GitHubAnalyzer({ onBack }: { onBack: () => void }) {  const [mode, setMode] = useState<'single' | 'compare'>('single');

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [result, setResult] = useState<Analysis | null>(null);

  const [leftInput, setLeftInput] = useState('');
  const [rightInput, setRightInput] = useState('');
  const [comparing, setComparing] = useState(false);
  const [left, setLeft] = useState<Analysis | null>(null);
  const [right, setRight] = useState<Analysis | null>(null);
  const [leftError, setLeftError] = useState('');
  const [rightError, setRightError] = useState('');
  const [leftSuggestions, setLeftSuggestions] = useState<string[]>([]);
  const [rightSuggestions, setRightSuggestions] = useState<string[]>([]);
  const [analyzing, setAnalyzing] = useState<{ steps: AnalysisStep[]; run: () => Promise<void> } | null>(null);

  const analyze = async (override?: string) => {
    const target = (override ?? input).trim();
    if (override !== undefined) setInput(override);
    if (!target) {
      setError('Enter a GitHub username or public repo URL.');
      setResult(null);
      return;
    }
    setAnalyzing({
      steps: [
        {
          label: `Resolving “${target.length > 48 ? `${target.slice(0, 47)}…` : target}”`,
          detail: <span className="tiny" style={{ display: 'block', marginTop: 2 }}>Handle or repo URL — read live from the public GitHub API</span>,
        },
        { label: 'Fetching public repos', detail: <span className="tiny" style={{ display: 'block', marginTop: 2 }}>Repositories, languages, stars & forks</span> },
        { label: 'Counting recent activity & documentation' },
        { label: 'Building your level & next projects' },
      ],
      run: async () => {
        setLoading(true);
        setError('');
        setSuggestions([]);
        setResult(null);
        try {
          setResult(await analyzeGithub(target));
        } catch (e: any) {
          setError(e.message ?? 'Something went wrong fetching from GitHub.');
          if (e instanceof GhLookupError) setSuggestions(e.suggestions);
        } finally {
          setLoading(false);
        }
      },
    });
  };

  const compare = async (leftOverride?: string, rightOverride?: string) => {
    const leftValue = (leftOverride ?? leftInput).trim();
    const rightValue = (rightOverride ?? rightInput).trim();

    if (leftOverride !== undefined) setLeftInput(leftOverride);
    if (rightOverride !== undefined) setRightInput(rightOverride);

    if (!leftValue || !rightValue) {
      setLeftError(leftValue ? '' : 'Enter the first GitHub handle.');
      setRightError(rightValue ? '' : 'Enter the second GitHub handle.');
      setLeft(null);
      setRight(null);
      return;
    }

    setAnalyzing({
      steps: [
        {
          label: 'Fetching both profiles',
          detail: (
            <span className="tiny" style={{ display: 'block', marginTop: 2 }}>
              “{leftValue.length > 40 ? `${leftValue.slice(0, 39)}…` : leftValue}” vs “{rightValue.length > 40 ? `${rightValue.slice(0, 39)}…` : rightValue}”
            </span>
          ),
        },
        { label: 'Comparing public repos, stars & activity' },
        { label: 'Scoring each profile (0–100)' },
        { label: 'Declaring the stronger profile' },
      ],
      run: async () => {
        setComparing(true);
        setLeft(null);
        setRight(null);
        setLeftError('');
        setRightError('');
        setLeftSuggestions([]);
        setRightSuggestions([]);

        const [a, b] = await Promise.allSettled([analyzeGithub(leftValue), analyzeGithub(rightValue)]);
        if (a.status === 'fulfilled') setLeft(a.value);
        else {
          setLeftError(a.reason?.message ?? 'Could not fetch this profile.');
          if (a.reason instanceof GhLookupError) setLeftSuggestions(a.reason.suggestions);
        }

        if (b.status === 'fulfilled') setRight(b.value);
        else {
          setRightError(b.reason?.message ?? 'Could not fetch this profile.');
          if (b.reason instanceof GhLookupError) setRightSuggestions(b.reason.suggestions);
        }
        setComparing(false);
      },
    });
  };

  const swap = () => {
    setLeftInput(rightInput);
    setRightInput(leftInput);
    setLeft(null);
    setRight(null);
    setLeftError('');
    setRightError('');
    setLeftSuggestions([]);
    setRightSuggestions([]);
  };

  const bothReady = left && right;
  const rows = bothReady ? compareRows(left, right) : [];
  const leftWins = rows.filter((r) => r.winner === 'a').length;
  const rightWins = rows.filter((r) => r.winner === 'b').length;
  const leader = leftWins === rightWins ? null : leftWins > rightWins ? left : right;
  const leaderWins = Math.max(leftWins, rightWins);

  if (analyzing) {
    return (
      <AnalyzingPanel
        stepLabel="GitHub analysis"
        kicker="GitHub analyzer"
        title={mode === 'compare' ? 'Comparing profiles' : 'Analyzing your profile'}
        sub={mode === 'compare' ? 'Fetching both public profiles and comparing them signal by signal.' : 'Reading your public repos live from GitHub — languages, activity and profile strength.'}
        steps={analyzing.steps}
        onDone={async () => {
          const run = analyzing.run;
          await run();
          setAnalyzing(null);
        }}
      />
    );
  }

  return (
    <main className="screen step-screen">
      <StepBar step={2} total={2} label="GitHub analysis" onBack={onBack} />
      <div className="panel wide">
        <p className="kicker">GitHub analyzer</p>
        <h1 className="step-title">What are you actually at?</h1>
        <p className="step-sub">
          Paste a <b>GitHub username</b> (handle) or a <b>repo URL</b>. I’ll read public repos and give you a concrete
          level + what to build next. Or compare two profiles head to head.
        </p>

        <div className="gh-mode-row">
          <div className="segmented" role="tablist" aria-label="GitHub analyzer mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'single'}
              className={mode === 'single' ? 'on' : ''}
              onClick={() => setMode('single')}
            >
              Single profile
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'compare'}
              className={mode === 'compare' ? 'on' : ''}
              onClick={() => setMode('compare')}
            >
              Compare two
            </button>
          </div>
        </div>

        {mode === 'single' ? (
          <>
            <label className="field-label" htmlFor="gh-input">GitHub username or repo URL</label>
            <div className="gh-input-row">
              <input
                id="gh-input"
                type="text"
                placeholder="e.g. haldkardevansh-76  or  https://github.com/owner/repo"
                value={input}
                onChange={(e) => { setInput(e.target.value); setError(''); }}
                onKeyDown={(e) => e.key === 'Enter' && analyze()}
              />
              <button type="button" className="btn primary" onClick={() => analyze()} disabled={loading}>
                {loading ? <Icon name="clock" size={14} /> : <Icon name="search" size={14} />}
                {loading ? 'Analyzing…' : 'Analyze'}
              </button>
            </div>

            <p className="tiny" style={{ marginTop: 8 }}>
              Common issue: use the GitHub <b>handle</b> from the URL (e.g. <code>haldkardevansh-76</code>), not the display name.
            </p>

            {error && <p className="gh-error">{error}</p>}
            <SuggestionPicker suggestions={suggestions} onPick={(h) => analyze(h)} />

            {result && (
              <div className="gh-result">
                <div className="gh-level-card">
                  <span className="gh-level-label">Current level ({result.usernameLabel})</span>
                  <b>{result.level}</b>
                  <p style={{ marginTop: 8, fontSize: 13, lineHeight: 1.55, color: 'var(--ink-2)' }}>{result.levelReason}</p>
                </div>

                <div className="gh-repos" style={{ marginTop: 12 }}>
                  <span className="kicker" style={{ display: 'block', marginBottom: 6 }}>
                    {result.isSingleRepo
                      ? `Repo analyzed: ${result.usernameLabel}`
                      : `Public repos found on @${result.usernameLabel} (${result.repos.length})`}
                  </span>
                  {result.resolvedNote && (
                    <p className="tiny" style={{ margin: '0 0 8px', color: 'var(--rose)' }}>{result.resolvedNote}</p>
                  )}
                  <ul>
                    {result.repos.map((r) => (
                      <li key={r.name}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline', flexWrap: 'wrap' }}>
                          <b>{r.name}</b>
                          <a className="res-link small" href={r.html_url} target="_blank" rel="noreferrer">Open <Icon name="external" size={12} /></a>
                        </div>
                        <span className="gh-repo-meta">
                          {r.language !== '—' && <span className="chip static">{r.language}</span>}
                          {r.stars > 0 && <span>★ {r.stars}</span>}
                          {r.forks > 0 && <span>Forks {r.forks}</span>}
                          <span>Updated {new Date(r.updated_at).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </span>
                        {r.description ? <p className="gh-repo-desc">{r.description}</p> : <p className="gh-repo-desc" style={{ fontStyle: 'italic' }}>No description — add one to make this repo understandable.</p>}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="resume-stack-card" style={{ marginTop: 12 }}>
                  <span className="kicker">Profile metrics (public)</span>
                  <div className="skill-chips" style={{ marginTop: 8 }}>
                    <span className="chip static">Score: {scoreProfile(result)}/100</span>
                    <span className="chip static">Repos: {result.metrics.repos}</span>
                    <span className="chip static">Stars: {result.metrics.stars}</span>
                    <span className="chip static">Forks: {result.metrics.forks}</span>
                    <span className="chip static">Active (90d): {result.metrics.recent90d}</span>
                    <span className="chip static">With description: {result.metrics.withDescription}</span>
                  </div>
                </div>

                <div style={{ display: 'grid', gap: 10, marginTop: 12 }}>
                  <div className="skill-path-secondary">
                    <b>What your GitHub shows (strengths)</b>
                    <ul style={{ paddingLeft: 18, margin: '6px 0 0', fontSize: 12.5, lineHeight: 1.55 }}>
                      {result.strengths.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                  <div className="skill-path-secondary">
                    <b>Gaps to fix (high impact)</b>
                    <ul style={{ paddingLeft: 18, margin: '6px 0 0', fontSize: 12.5, lineHeight: 1.55 }}>
                      {result.gaps.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                </div>

                {result.topLanguages.length > 0 && (
                  <div className="gh-langs" style={{ marginTop: 14 }}>
                    <span className="tiny">Primary languages</span>
                    <div className="lang-chips">
                      {result.topLanguages.map((l) => (
                        <span key={l} className="chip static on">{l}</span>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ marginTop: 16 }}>
                  <span className="kicker" style={{ display: 'block', marginBottom: 8 }}>What to build next (specific, in order)</span>
                  {result.nextProjects.map((p, idx) => (
                    <div key={idx} className="resume-next-skill" style={{ marginTop: idx === 0 ? 0 : 10, borderLeftColor: idx === 0 ? 'var(--rose)' : 'var(--blue)' }}>
                      <div className="start-top">
                        <span className="start-flag" style={{ color: idx === 0 ? undefined : 'var(--blue)' }}>
                          <Icon name={idx === 0 ? 'spark' : 'arrow'} size={14} /> {idx === 0 ? 'Best next move' : `Option ${idx + 1}`}
                        </span>
                      </div>
                      <h3 style={{ margin: '8px 0 4px', fontSize: 17 }}>{p.title}</h3>
                      <p className="start-reason" style={{ margin: '0 0 8px' }}>{p.why}</p>
                      <div style={{ borderTop: '1px solid var(--line)', paddingTop: 8 }}>
                        <b style={{ fontSize: 12.5, display: 'block', marginBottom: 4 }}>Build steps:</b>
                        <ul style={{ paddingLeft: 18, margin: 0, fontSize: 12.5, lineHeight: 1.55 }}>
                          {p.build.map((b, i) => <li key={i} style={{ marginBottom: 4 }}>{b}</li>)}
                        </ul>
                      </div>
                      <div className="skill-chips" style={{ marginTop: 10 }}>
                        {p.skills.map((s) => <span key={s} className="chip static">{s}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            <p className="tiny" style={{ marginTop: 10 }}>
              You vs a friend, teammate or a profile you look up to. Both profiles are read live from the public GitHub
              API — private repos don’t count for either side.
            </p>

            <div className="gh-compare-grid">
              <div>
                <label className="field-label" htmlFor="gh-left">You</label>
                <div className="gh-input-row">
                  <input
                    id="gh-left"
                    type="text"
                    placeholder="your GitHub handle or repo URL"
                    value={leftInput}
                    onChange={(e) => { setLeftInput(e.target.value); setLeftError(''); }}
                    onKeyDown={(e) => e.key === 'Enter' && compare()}
                  />
                </div>
              </div>
              <div>
                <label className="field-label" htmlFor="gh-right">Friend / other</label>
                <div className="gh-input-row">
                  <input
                    id="gh-right"
                    type="text"
                    placeholder="their GitHub handle or repo URL"
                    value={rightInput}
                    onChange={(e) => { setRightInput(e.target.value); setRightError(''); }}
                    onKeyDown={(e) => e.key === 'Enter' && compare()}
                  />
                </div>
              </div>
            </div>

            <div className="gh-compare-actions">
              <button type="button" className="btn primary" onClick={() => compare()} disabled={comparing}>
                {comparing ? <Icon name="clock" size={14} /> : <Icon name="spark" size={14} />}
                {comparing ? 'Comparing…' : 'Compare'}
              </button>
              {(leftInput || rightInput) && (
                <button type="button" className="btn ghost" onClick={swap} disabled={comparing}>
                  <Icon name="rotate" size={14} /> Swap sides
                </button>
              )}
            </div>

            {leftError && <p className="gh-error">You — {leftError}</p>}
            <SuggestionPicker suggestions={leftSuggestions} onPick={(h) => compare(h)} />
            {rightError && <p className="gh-error">Friend / other — {rightError}</p>}
            <SuggestionPicker suggestions={rightSuggestions} onPick={(h) => compare(undefined, h)} />

            {bothReady && (
              <div className="cmp-verdict">
                <span className="kicker">Result</span>
                {leader ? (
                  <>
                    <b>@{leader.usernameLabel} has the stronger public profile</b>
                    <p className="cmp-verdict-sub">
                      Wins {leaderWins} of {rows.length} signals. Public repos, stars, recent activity, documentation,
                      stack range and testing are all counted — nothing else.
                    </p>
                  </>
                ) : (
                  <>
                    <b>It’s a tie</b>
                    <p className="cmp-verdict-sub">Both profiles win the same number of signals. Check the table to see where each side is ahead.</p>
                  </>
                )}
                <div className="cmp-verdict-scores">
                  <span className="chip static on">@{left!.usernameLabel} · {scoreProfile(left!)}/100</span>
                  <span className="chip static on">@{right!.usernameLabel} · {scoreProfile(right!)}/100</span>
                </div>
              </div>
            )}

            {left && right && (
              <div className="cmp-table">
                <div className="cmp-row cmp-row-head">
                  <span>Signal</span>
                  <span>@{left.usernameLabel}</span>
                  <span>@{right.usernameLabel}</span>
                </div>
                {rows.map((r) => (
                  <div className="cmp-row" key={r.label}>
                    <span className="cmp-label">{r.label}</span>
                    <span className={r.winner === 'a' ? 'cmp-win' : ''}>{r.a}{r.winner === 'a' && <span className="cmp-dot" aria-label="better" />}</span>
                    <span className={r.winner === 'b' ? 'cmp-win' : ''}>{r.b}{r.winner === 'b' && <span className="cmp-dot" aria-label="better" />}</span>
                  </div>
                ))}
              </div>
            )}

            {(left || right) && (
              <div className="cmp-cards">
                {left && <CompareColumn analysis={left} side="You" />}
                {right && <CompareColumn analysis={right} side="Friend / other" />}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
