import { useState } from 'react';
import { StepBar } from './Chrome';
import { Icon } from './Icon';
import { AnalyzingPanel, type AnalysisStep } from './Analyzing';

// A simple client-side skill relationship engine.
// Each entry: skills you already have → what to learn next → what job that unlocks.
interface SkillPath {
  known: string[];
  next: string;
  job: string;
  note: string;
}

const PATHS: SkillPath[] = [
  {
    known: ['html', 'css'],
    next: 'JavaScript (DOM & ES6)',
    job: 'Frontend Developer',
    note: 'HTML+CSS without JS is decoration. JS is what makes it interactive — the single highest-leverage next step.',
  },
  {
    known: ['html', 'css', 'javascript'],
    next: 'React',
    job: 'Frontend Developer',
    note: 'With solid JS, React lets you build real app UIs instead of page fragments. It is the most demanded frontend skill in job listings.',
  },
  {
    known: ['react', 'javascript'],
    next: 'Node.js & Express',
    job: 'Full-stack Developer',
    note: 'You can build the frontend. Adding a backend makes you the person who ships a product, not a component.',
  },
  {
    known: ['python'],
    next: 'Pandas & NumPy',
    job: 'Data Analyst',
    note: 'Python alone is a language. Pandas is where it becomes a data job. This is the fastest path from "knows Python" to "can do the work".',
  },
  {
    known: ['python', 'pandas'],
    next: 'SQL',
    job: 'Data Analyst',
    note: 'Real data lives in databases, not CSVs. SQL is what makes Pandas output actually useful.',
  },
  {
    known: ['python', 'sql'],
    next: 'Power BI or Tableau',
    job: 'Data Analyst',
    note: 'You can extract and clean. Now you present. A dashboard is what a hiring manager can see and understand in 30 seconds.',
  },
  {
    known: ['java'],
    next: 'Spring Boot',
    job: 'Backend Developer',
    note: 'Java without a framework is theory. Spring Boot is what 80% of Indian enterprise backend jobs actually use.',
  },
  {
    known: ['c++'],
    next: 'Data Structures & Algorithms',
    job: 'SDE (Systems)',
    note: 'C++ rewards depth over breadth. Pairing it with strong DSA makes you credible for performance-critical roles.',
  },
  {
    known: ['dsa'],
    next: 'System Design basics',
    job: 'SDE',
    note: 'You can solve the problem. Now show you can architect it. System design is the differentiator past year 2.',
  },
  {
    known: ['docker'],
    next: 'Kubernetes (basics)',
    job: 'DevOps Engineer',
    note: 'Docker is one container. Kubernetes is the fleet. Knowing both is the standard DevOps stack in 2026.',
  },
  {
    known: ['aws'],
    next: 'Terraform or Pulumi',
    job: 'Cloud / DevOps Engineer',
    note: 'Clicking through the AWS console scales to a team of one. IaC tools scale to a company.',
  },
  {
    known: ['react', 'node'],
    next: 'TypeScript',
    job: 'Full-stack Developer (Senior-track)',
    note: 'JS at scale is painful. TypeScript is what separates "I made an app" from "I built a maintainable product".',
  },
  {
    known: ['machine learning'],
    next: 'MLOps / model deployment',
    job: 'ML Engineer',
    note: 'Most ML grads stop at a notebook. A deployed endpoint with monitoring is what makes you hireable, not just academic.',
  },
  {
    known: ['ui design', 'figma'],
    next: 'React (component-level)',
    job: 'Design Engineer',
    note: 'Designers who can build are rare and expensive. Figma + React is the exact combination that unlocks product teams.',
  },
];

function normalize(s: string): string {
  const base = s.toLowerCase().replace(/[^a-z0-9+.# ]/g, '').trim();
  const aliases: Record<string, string> = {
    'js': 'javascript',
    'ts': 'typescript',
    'html5': 'html',
    'css3': 'css',
    'nodejs': 'node.js',
    'node js': 'node.js',
    'reactjs': 'react',
    'react.js': 'react',
    'postgres': 'sql',
    'postgresql': 'sql',
    'mysql': 'sql',
    'golang': 'go',
    'py': 'python',
    'c sharp': 'c#',
    'csharp': 'c#',
  };
  return aliases[base] ?? base;
}

function sameSkill(a: string, b: string) {
  const na = normalize(a);
  const nb = normalize(b);
  return na === nb || na.startsWith(nb) || nb.startsWith(na);
}

function findPaths(skills: string[]): SkillPath[] {
  const unique: string[] = [];
  for (const s of skills) {
    const n = normalize(s);
    if (!n) continue;
    if (!unique.some((u) => sameSkill(u, n))) unique.push(s);
  }
  const norm = unique.map(normalize);
  const matched: SkillPath[] = [];
  for (const p of PATHS) {
    const pKnown = p.known.map(normalize);
    const hitCount = pKnown.filter((k) => norm.some((s) => sameSkill(s, k))).length;
    const nextIsKnown = norm.some((s) => sameSkill(s, normalize(p.next)));
    // require actual entered skills to match, and don't recommend what user already has
    if (hitCount >= Math.max(1, Math.ceil(p.known.length * 0.5)) && hitCount > 0 && !nextIsKnown) {
      matched.push(p);
    }
  }
  // Sort: more specific matches first
  return matched.sort((a, b) => b.known.length - a.known.length);
}

export function SkillTeller({ onBack }: { onBack: () => void }) {
  const [boxes, setBoxes] = useState<string[]>(['', '', '', '', '']);
  const [results, setResults] = useState<SkillPath[] | null>(null);
  const [error, setError] = useState('');
  const [analyzing, setAnalyzing] = useState<{ steps: AnalysisStep[]; run: () => void } | null>(null);

  const filled = boxes.map((b) => b.trim()).filter(Boolean);
  const uniqueFilled = filled.filter((s, i) => filled.findIndex((x) => normalize(x) === normalize(s)) === i);
  const canAnalyze = uniqueFilled.length >= 2;

  const setBox = (i: number, val: string) => {
    setBoxes((prev) => prev.map((b, idx) => (idx === i ? val : b)));
    setResults(null);
    setError('');
  };

  const addBox = () => setBoxes((prev) => (prev.length >= 5 ? prev : [...prev, '']));
  const removeBox = (i: number) => setBoxes((prev) => (prev.length <= 2 ? prev : prev.filter((_, idx) => idx !== i)));

  const analyze = () => {
    if (!canAnalyze) {
      setError('Enter at least 2 different skills.');
      setResults(null);
      return;
    }
    setError('');
    const paths = findPaths(uniqueFilled);
    const duplicates = filled.length - uniqueFilled.length;
    setAnalyzing({
      steps: [
        {
          label: 'Reading the skills you entered',
          detail: (
            <span style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
              {uniqueFilled.map((s) => <span key={s} className="chip static on">{s}</span>)}
            </span>
          ),
        },
        {
          label: 'Cleaning duplicates & variants',
          detail: (
            <span className="tiny" style={{ display: 'block', marginTop: 2 }}>
              {duplicates > 0
                ? `Merged ${duplicates} duplicate entr${duplicates === 1 ? 'y' : 'ies'} (e.g. JS = JavaScript)`
                : 'No duplicates — clean list'}
            </span>
          ),
        },
        { label: 'Mapping adjacent in-demand skills' },
        { label: 'Ranking your fastest direction' },
      ],
      run: () => setResults(paths),
    });
  };

  if (analyzing) {
    return (
      <AnalyzingPanel
        stepLabel="Skill teller"
        kicker="Skill teller"
        title="Finding your direction"
        sub="Matching the skills you entered to the next step that unlocks a job."
        steps={analyzing.steps}
        onDone={() => {
          analyzing.run();
          setAnalyzing(null);
        }}
      />
    );
  }

  return (
    <main className="screen step-screen">
      <StepBar step={2} total={2} label="Skill teller" onBack={onBack} />
      <div className="panel wide">
        <p className="kicker">Skill teller</p>
        <h1 className="step-title">What do you actually know?</h1>
        <p className="step-sub">
          Enter 2 to 5 skills you genuinely know. We’ll suggest the next skill to learn (and we won’t suggest skills you already entered).
        </p>

        <div className="skill-boxes">
          {boxes.map((val, i) => (
            <div key={i} className="skill-box-row">
              <input
                type="text"
                placeholder={i === 0 ? 'e.g. HTML' : i === 1 ? 'e.g. CSS' : i === 2 ? 'e.g. JavaScript' : `Skill ${i + 1} (optional)`}
                value={val}
                onChange={(e) => setBox(i, e.target.value)}
                className="skill-input"
                aria-label={`Skill ${i + 1}`}
              />
              {boxes.length > 2 && (
                <button type="button" className="skill-remove" onClick={() => removeBox(i)} aria-label={`Remove skill ${i + 1}`}>
                  ×
                </button>
              )}
            </div>
          ))}
          {boxes.length < 5 && (
            <button type="button" className="btn ghost small" onClick={addBox}>
              + Add another skill
            </button>
          )}
        </div>
        {error && <p className="gh-error" style={{ marginTop: 10 }}>{error}</p>}

        <button
          type="button"
          className="btn primary"
          disabled={!canAnalyze}
          onClick={analyze}
          style={{ marginTop: 18 }}
        >
          <Icon name="spark" size={14} />
          {canAnalyze ? 'Find my direction' : 'Fill at least 2 skills'}
        </button>

        {results && (
          <div className="skill-results">
            {results.length === 0 ? (
              <p className="skill-empty">
                No exact match in the path library yet. Try adding more specific skills, or fall back
                to the <b>Full Roadmap</b> flow to pick a target and get a structured plan.
              </p>
            ) : (
              <>
                <div className="skill-path-top">
                  <span className="kicker">Top recommendation</span>
                  <b>{results[0].next}</b>
                  <p>{results[0].note}</p>
                  <span className="skill-job-chip">
                    Unlocks: {results[0].job}
                  </span>
                </div>
                {results.slice(1, 4).map((r, i) => (
                  <div key={i} className="skill-path-secondary">
                    <span className="tiny">
                      {i + 2}. Also possible if you add one more skill:
                    </span>
                    <b>{r.next}</b>
                    <span>{r.note}</span>
                    <span className="skill-job-chip small">{r.job}</span>
                  </div>
                ))}
              </>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
