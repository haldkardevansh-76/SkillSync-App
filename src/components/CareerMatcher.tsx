import { useState } from 'react';
import { StepBar } from './Chrome';
import { Icon } from './Icon';
import { AnalyzingPanel, type AnalysisStep } from './Analyzing';
import { understandText, tokensOf, hasPhrase, textPlausibility, STACK_LABELS, type Understanding } from '../lib/understand';

interface Answers {
  role: string;
  stack: string;
  likes: string;
  wants: string;
  years: string;
}

interface Recommendation {
  skill: string;
  priority: number;
  reason: string;
  salaryImpact: string;
}

const STACK_SKILLS: Record<string, Recommendation[]> = {
  frontend: [
    { skill: 'TypeScript', priority: 1, reason: 'Every senior frontend role in 2026 lists TS as required, not optional. It is the single highest-signal skill to add to your frontend profile.', salaryImpact: '+15–25% in most offers' },
    { skill: 'System Design (frontend)', priority: 2, reason: 'Once you pass junior level, interviewers stop testing syntax and start testing trade-offs. Frontend system design is the differentiator.', salaryImpact: 'Unlocks senior band' },
    { skill: 'Testing (Vitest + Playwright)', priority: 3, reason: 'Teams that ship fast have tests. Knowing how to write them makes you the person who can own a codebase.', salaryImpact: 'Signals seniority' },
  ],
  backend: [
    { skill: 'System Design', priority: 1, reason: 'The #1 gap in mid-level backend interviews. Being able to whiteboard a scalable architecture moves you from "coder" to "engineer" in the interview.', salaryImpact: 'Unlocks senior band' },
    { skill: 'Kafka / event-driven architecture', priority: 2, reason: 'Most real backend systems use message queues. Knowing Kafka or RabbitMQ is what separates a CRUD dev from a backend engineer.', salaryImpact: '+20% in tech companies' },
    { skill: 'Observability (Prometheus + Grafana)', priority: 3, reason: 'Being the person who can debug a production incident in 10 minutes is worth a promotion.', salaryImpact: 'Ops/senior signal' },
  ],
  data: [
    { skill: 'SQL (advanced: window functions, CTEs)', priority: 1, reason: 'Every data role interview is 40% SQL. Advanced query writing is what separates you from people who only know SELECT *.', salaryImpact: 'Baseline for all data roles' },
    { skill: 'Python (Pandas + NumPy)', priority: 2, reason: 'SQL gets the data, Python analyzes it. This pair covers 80% of data analyst work.', salaryImpact: 'Standard requirement' },
    { skill: 'MLOps / model deployment', priority: 3, reason: 'The gap between "ran a model" and "shipped a model" is deployment. This is what gets you past the data scientist ceiling.', salaryImpact: 'Unlocks ML engineer roles' },
  ],
  fullstack: [
    { skill: 'TypeScript', priority: 1, reason: 'If you are fullstack but still on plain JS, TypeScript is the fastest credibility upgrade. It is what 80% of new fullstack postings require.', salaryImpact: '+20% in most offers' },
    { skill: 'System Design', priority: 2, reason: 'Fullstack senior interviews are 70% system design. Practice drawing architecture diagrams for common problems (URL shortener, chat app, feed).', salaryImpact: 'Senior band unlock' },
    { skill: 'CI/CD & deployment pipelines', priority: 3, reason: 'Knowing how code gets from laptop to production without breaking is the skill that makes you the person a team lead wants on the project.', salaryImpact: 'Signals production-readiness' },
  ],
  devops: [
    { skill: 'Terraform / Pulumi', priority: 1, reason: 'Docker + cloud without IaC is the 2019 stack. Infrastructure-as-code is the 2026 standard. This is the highest-leverage skill to add.', salaryImpact: '+30% in cloud roles' },
    { skill: 'Kubernetes (beyond basics)', priority: 2, reason: 'Most DevOps roles now assume you can debug a failing pod, not just deploy one. Go deep on scheduling, network policies, and observability.', salaryImpact: 'Senior DevOps band' },
    { skill: 'Security (basic: OWASP, secrets management)', priority: 3, reason: 'Security-aware DevOps engineers are rare and expensive. Knowing where things leak makes you the person who gets promoted.', salaryImpact: 'Niche premium' },
  ],
  mobile: [
    { skill: 'Backend API design (REST + GraphQL)', priority: 1, reason: 'Mobile devs who can design their own API are worth 2x mobile-only devs. Even basic Node/Express makes you a product engineer, not a screen builder.', salaryImpact: 'Unlocks full mobile roles' },
    { skill: 'CI/CD for mobile (Fastlane)', priority: 2, reason: 'Manual app releases are a scaling bottleneck. Knowing Fastlane or similar makes you the person who can ship 3x more frequently.', salaryImpact: 'Senior mobile signal' },
    { skill: 'Performance profiling', priority: 3, reason: 'The difference between "app works" and "app is fast" is profiling. This is what gets you past the 2-year mark.', salaryImpact: 'Senior band' },
  ],
};

const STACK_TARGETS: Record<string, { id: string; label: string }> = {
  frontend: { id: 'fullstack', label: 'Full-Stack Developer' },
  backend: { id: 'sde', label: 'Software Engineer (SDE)' },
  data: { id: 'data-analyst', label: 'Data Analyst' },
  fullstack: { id: 'fullstack', label: 'Full-Stack Developer' },
  devops: { id: 'aws-saa', label: 'AWS Solutions Architect' },
  mobile: { id: 'fullstack', label: 'Full-Stack Developer' },
};

type Phase = 'form' | 'analyzing' | 'result';

interface AnalysisSnapshot {
  answers: Answers;
  understanding: Understanding;
  recommendations: Recommendation[];
}

export function CareerMatcher({
  onBack,
  onOpenTarget,
}: {
  onBack: () => void;
  onOpenTarget?: (targetId: string) => void;
}) {
  const [answers, setAnswers] = useState<Answers>({ role: '', stack: '', likes: '', wants: '', years: '' });
  const [phase, setPhase] = useState<Phase>('form');
  const [snapshot, setSnapshot] = useState<AnalysisSnapshot | null>(null);
  const [error, setError] = useState('');

  const patch = (field: keyof Answers, val: string) => {
    setAnswers((prev) => ({ ...prev, [field]: val }));
    setError('');
  };

  const yearsNum = answers.years.trim() === '' ? null : Number(answers.years);
  const yearsInvalid = answers.years.trim() !== '' && (!Number.isFinite(yearsNum) || !Number.isInteger(yearsNum) || (yearsNum as number) < 0 || (yearsNum as number) > 60);
  const hasAnyInput =
    (answers.role.trim().length >= 2 || answers.stack.trim().length >= 2 || answers.likes.trim().length >= 2 || answers.wants.trim().length >= 2) && !yearsInvalid;

  const analyze = () => {
    const u = understandText(answers);

    // Gate: never "match" gibberish or empty-of-signal text to a default stack.
    const signalFound =
      u.mentionedSkills.length > 0 || u.goals.length > 0 || Object.values(u.scores).some((s) => s > 0);
    if (!signalFound) {
      const { ratio } = textPlausibility(`${answers.role} ${answers.stack} ${answers.likes} ${answers.wants}`);
      if (ratio < 0.5) {
        setError(
          'That looks like keyboard mash rather than words, so there is nothing to match yet. ' +
            'Try writing your role or skills — e.g. “Backend developer using Node and PostgreSQL”, ' +
            'or a sentence like “I enjoy building websites”.',
        );
      } else {
        setError(
          'I couldn’t pick a role or any skills out of that yet. Add a tool you actually use ' +
            '(React, Python, Excel, Docker…) or tell me in a sentence what you enjoy doing at work.',
        );
      }
      return;
    }
    setError('');

    const allTokens = tokensOf(`${answers.role} ${answers.stack} ${answers.likes} ${answers.wants}`);
    const known = (word: string, skillLabel?: string) =>
      hasPhrase(allTokens, word) || (skillLabel ? u.currentSkills.includes(skillLabel) : false);

    const base = STACK_SKILLS[u.stackId] ?? STACK_SKILLS.fullstack;
    const filtered = base.filter((r) => {
      const s = r.skill.toLowerCase();
      // only skills the user already uses count as "known" — desired skills stay recommended
      if (u.currentSkills.includes('TypeScript') && s.startsWith('typescript')) return false;
      if (known('system design', 'System Design') && s.startsWith('system design')) return false;
      if (known('kafka', 'Kafka') && s.startsWith('kafka')) return false;
      if (known('docker', 'Docker') && s.includes('docker')) return false;
      if (known('kubernetes', 'Kubernetes') && s.startsWith('kubernetes')) return false;
      if (known('prometheus') && s.startsWith('observability')) return false;
      if (u.currentSkills.includes('Python') && s.startsWith('python')) return false;
      if (u.currentSkills.includes('SQL') && s.startsWith('sql')) return false;
      return true;
    });

    setSnapshot({
      answers: { ...answers },
      understanding: u,
      recommendations: filtered.length ? filtered : base,
    });
    setPhase('analyzing');
  };

  const clip = (s: string, n = 72) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

  // ---------------------------------------------------------- analyzing view
  if (phase === 'analyzing' && snapshot) {
    const a = snapshot.answers;
    const u = snapshot.understanding;
    const skillChips = (labels: string[], prefix?: string) =>
      labels.map((s) => (
        <span key={(prefix ?? '') + s} className="chip static on">{prefix ? `${prefix} ${s}` : s}</span>
      ));
    const steps: AnalysisStep[] = [
      {
        label: 'Reading what you told us',
        detail: (
          <span className="tiny" style={{ display: 'block', marginTop: 2 }}>
            “{clip([a.role, a.stack].filter(Boolean).join(' · ') || a.likes || a.wants || 'your answers')}”
          </span>
        ),
      },
      {
        label: 'Picking up the skills you mentioned',
        detail: u.currentSkills.length || u.desiredSkills.length ? (
          <span style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
            {skillChips(u.currentSkills)}
            {skillChips(u.desiredSkills, 'learn:')}
          </span>
        ) : (
          <span className="tiny" style={{ display: 'block', marginTop: 2 }}>No named tools yet — that is fine, we match on your role and goals.</span>
        ),
      },
      {
        label: 'Understanding where you want to go',
        detail: (
          <>
            {u.goals.length > 0 && (
              <span style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                {u.goals.map((g) => <span key={g} className="chip static on">wants: {g}</span>)}
              </span>
            )}
            {u.ruledOutStacks.length > 0 && (
              <span className="tiny" style={{ display: 'block', marginTop: 4, color: 'var(--rose)' }}>
                You ruled out: {u.ruledOutStacks.join(', ')}
              </span>
            )}
            {u.goals.length === 0 && u.ruledOutStacks.length === 0 && (
              <span className="tiny" style={{ display: 'block', marginTop: 2 }}>Matching on your current stack and role.</span>
            )}
          </>
        ),
      },
      {
        label: `Matching you to the ${STACK_LABELS[u.stackId]} stack & ranking`,
        detail: <span className="tiny" style={{ display: 'block', marginTop: 2 }}>Comparing against 2025–26 job postings for this stack</span>,
      },
    ];

    return (
      <AnalyzingPanel
        stepLabel="Career match"
        kicker="Analyzing your answers"
        title="Matching your career"
        sub="We read every word you wrote — roles, tools, what you enjoy and what you want to change."
        steps={steps}
        durations={[700, 950, 800, 650]}
        onDone={() => setPhase('result')}
      />
    );
  }

  // -------------------------------------------------------------- result view
  if (phase === 'result' && snapshot) {
    const a = snapshot.answers;
    const u = snapshot.understanding;
    const target = STACK_TARGETS[u.stackId];
    return (
      <main className="screen step-screen">
        <StepBar step={2} total={2} label="Career match" onBack={() => setPhase('form')} />
        <div className="panel wide">
          <p className="kicker">Your priority skill list</p>
          <h1 className="step-title">Learn these next</h1>

          <div className="resume-stack-card" style={{ marginTop: 14 }}>
            <span className="kicker">What you told us</span>
            <p style={{ margin: '8px 0 0', fontSize: 13.5, lineHeight: 1.7, color: 'var(--ink-2)' }}>
              {a.role.trim() && <><b style={{ color: 'var(--ink)' }}>Role:</b> {clip(a.role, 90)} · </>}
              {a.stack.trim() && <><b style={{ color: 'var(--ink)' }}>Stack:</b> {clip(a.stack, 90)} · </>}
              {(a.years.trim() || u.years !== null) && (
                <><b style={{ color: 'var(--ink)' }}>Experience:</b> {a.years.trim() || u.years} yrs · </>
              )}
              {u.level && <><b style={{ color: 'var(--ink)' }}>Level:</b> {u.level} · </>}
              <b style={{ color: 'var(--ink)' }}>Matched to:</b> {STACK_LABELS[u.stackId]} stack
            </p>
            {a.likes.trim() && (
              <p className="tiny" style={{ marginTop: 6 }}>You enjoy: “{clip(a.likes, 140)}”</p>
            )}
            {a.wants.trim() && (
              <p className="tiny" style={{ marginTop: 2 }}>You want to change: “{clip(a.wants, 140)}”</p>
            )}
            {(u.currentSkills.length > 0 || u.desiredSkills.length > 0 || u.goals.length > 0) && (
              <div className="skill-chips" style={{ marginTop: 10 }}>
                {u.currentSkills.map((s) => <span key={s} className="chip static">{s}</span>)}
                {u.desiredSkills.map((s) => <span key={s} className="chip static on">wants to learn: {s}</span>)}
                {u.goals.map((g) => <span key={g} className="chip static on">wants: {g}</span>)}
              </div>
            )}
            {(u.ruledOutStacks.length > 0 || u.ruledOutSkills.length > 0) && (
              <p className="tiny" style={{ marginTop: 6, color: 'var(--rose)' }}>
                Ruled out from your words:{' '}
                {[...u.ruledOutStacks, ...u.ruledOutSkills].join(', ')}
              </p>
            )}
          </div>

          <div className="career-result" style={{ marginTop: 18 }}>
            {snapshot.recommendations.map((r) => (
              <div key={r.skill} className={`career-rec priority-${r.priority}`}>
                <div className="career-rec-top">
                  <span className="career-priority-badge">#{r.priority}</span>
                  <b>{r.skill}</b>
                  <span className="career-salary">{r.salaryImpact}</span>
                </div>
                <p>{r.reason}</p>
              </div>
            ))}

            <div className="career-note">
              <Icon name="alert" size={14} />
              <p>
                Based on {STACK_LABELS[u.stackId].toLowerCase()}-stack patterns in 2025–26 job postings.
                Salary-impact figures are approximate and vary by city and company.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
              {onOpenTarget && target && (
                <button type="button" className="btn primary" onClick={() => onOpenTarget(target.id)}>
                  <Icon name="spark" size={15} /> Start the {target.label} roadmap
                </button>
              )}
              <button type="button" className="btn ghost" onClick={() => setPhase('form')}>
                <Icon name="back" size={15} /> Edit answers
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // ---------------------------------------------------------------- form view
  return (
    <main className="screen step-screen">
      <StepBar step={2} total={2} label="Career match" onBack={onBack} />
      <div className="panel wide">
        <p className="kicker">Career matcher</p>
        <h1 className="step-title">What should you learn next to upskill?</h1>
        <p className="step-sub">
          Tell us in your own words — a role, a stack, or even one sentence about what you enjoy and where you
          want to go. We read every word, pick out your skills, and rank what to learn next.
        </p>

        <div className="career-questions">
          <div className="career-q">
            <label>
              <span className="field-label">Your current role</span>
              <input
                type="text"
                placeholder="e.g. Frontend Developer, Data Analyst, CS student"
                value={answers.role}
                onChange={(e) => patch('role', e.target.value)}
              />
            </label>
          </div>

          <div className="career-q">
            <label>
              <span className="field-label">Your tech stack — the stuff you actually use daily</span>
              <input
                type="text"
                placeholder="e.g. React, TypeScript, Node, PostgreSQL"
                value={answers.stack}
                onChange={(e) => patch('stack', e.target.value)}
              />
            </label>
          </div>

          <div className="career-q">
            <label>
              <span className="field-label">What do you actually enjoy? <span className="optional">optional</span></span>
              <textarea
                rows={2}
                placeholder="e.g. I enjoy building interfaces and debugging tricky layout issues"
                value={answers.likes}
                onChange={(e) => patch('likes', e.target.value)}
              />
            </label>
          </div>

          <div className="career-q">
            <label>
              <span className="field-label">Where do you want to go next? <span className="optional">optional</span></span>
              <textarea
                rows={2}
                placeholder="e.g. I want more ownership and to move towards machine learning"
                value={answers.wants}
                onChange={(e) => patch('wants', e.target.value)}
              />
            </label>
          </div>

          <div className="career-q">
            <label>
              <span className="field-label">Years of experience <span className="optional">optional — number only</span></span>
              <input
                type="number"
                min={0}
                max={60}
                placeholder="e.g. 2"
                value={answers.years}
                onChange={(e) => patch('years', e.target.value)}
              />
            </label>
            {yearsInvalid && <p className="tiny" style={{ color: 'var(--rose)', marginTop: 6 }}>Enter a valid number of years (0–60).</p>}
          </div>
        </div>

        {error && <p className="gh-error" style={{ marginTop: 16 }}>{error}</p>}

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginTop: 20 }}>
          <button type="button" className="btn primary" disabled={!hasAnyInput} onClick={analyze}>
            <Icon name="spark" size={14} /> Analyze my answers
          </button>
          {!hasAnyInput && (
            <span className="tiny">Write a few words about your role, stack, or goals to continue.</span>
          )}
        </div>
      </div>
    </main>
  );
}
