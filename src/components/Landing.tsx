import { Icon } from './Icon';
import type { CountState } from './Chrome';
import type { Kind } from '../lib/types';
import { FeedbackDeck } from './FeedbackDeck';

const STEPS = [
  { t: 'You, briefly', d: 'Age and what you are studying right now.' },
  { t: 'Your aim', d: 'A job, a government exam, a degree — or not sure yet.' },
  { t: 'Your starting point', d: 'Tick the topics you already know, and how well.' },
  { t: 'Your roadmap', d: 'Every topic, in order, with hours and free resources.' },
];

export function Landing({
  count,
  stats,
  version,
  hasPlan,
  onStart,
  onResume,
  onCoverTarget,
}: {
  count: CountState | null;
  stats: { targets: number; topics: number; resources: number };
  version: string;
  hasPlan: boolean;
  onStart: () => void;
  onResume: () => void;
  onCoverTarget: (targetId: string | null, kind?: Kind) => void;
}) {
  return (
    <main className="screen landing">
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker rise" style={{ ['--d' as string]: '0ms' }}>
            Assessment · about 90 seconds
          </p>
          <h1 className="rise" style={{ ['--d' as string]: '70ms' }}>
            Where you are.
            <br />
            Where you&rsquo;re <em>going</em>.
          </h1>
          <p className="lede rise" style={{ ['--d' as string]: '150ms' }}>
            Tell us what you study and what you&rsquo;re aiming for. Tick what you already know. Get a
            dated, printable roadmap that covers <b>every topic</b> — and tells you which one to start
            with, and why.
          </p>
          <div className="cta-row rise" style={{ ['--d' as string]: '230ms' }}>
            <button type="button" className="btn primary xl" onClick={onStart}>
              Start now <Icon name="arrow" size={18} />
            </button>
            {hasPlan && (
              <button type="button" className="btn ghost" onClick={onResume}>
                Open my last roadmap
              </button>
            )}
          </div>
          <p className="micro rise" style={{ ['--d' as string]: '300ms' }}>
            No sign-up · nothing uploaded · print or save as PDF
          </p>
        </div>

        <aside className="path-card rise" style={{ ['--d' as string]: '200ms' }} aria-label="How it works">
          <div className="path-card-head">
            <span className="kicker">The route</span>
            <span className="mono">v{version}</span>
          </div>
          <ol className="path">
            {STEPS.map((s, i) => (
              <li key={s.t}>
                <span className="path-num">{i + 1}</span>
                <div>
                  <b>{s.t}</b>
                  <span>{s.d}</span>
                </div>
              </li>
            ))}
          </ol>
          <p className="path-foot">
            Hours are set Monday to Saturday. A 3-hour Sunday buffer is added automatically for backlog,
            practice and carry-forward.
          </p>
        </aside>
      </section>

      <section className="stat-row" aria-label="Library coverage">
        <div>
          <b>{stats.targets}</b>
          <span>targets covered</span>
        </div>
        <div>
          <b>{stats.topics}</b>
          <span>topics with hours</span>
        </div>
        <div>
          <b>{stats.resources}</b>
          <span>free resources linked</span>
        </div>
        <div>
          <b>{count ? new Intl.NumberFormat('en-IN').format(count.value) : '—'}</b>
          <span>started upskilling</span>
        </div>
      </section>

      <FeedbackDeck />

      <section className="covers">
        <p className="kicker">Covers</p>
        <p className="tiny" style={{ marginTop: 4 }}>
          Tap any topic to jump straight to its syllabus — tick what you've already learnt.
        </p>
        <div className="cover-chips">
          {[
            { label: 'Class 11 · PCM', targetId: 'class-11-science-pcm' },
            { label: 'Class 11 · PCB', targetId: 'class-11-science-pcb' },
            { label: 'Class 12 · PCM', targetId: 'class-12-science' },
            { label: 'Class 12 · PCB', targetId: 'class-12-science-pcb' },
            { label: 'Class 11 · Commerce', targetId: 'class-11-commerce' },
            { label: 'Class 12 · Commerce', targetId: 'class-12-commerce' },
            { label: 'Class 11 · Humanities', targetId: 'class-11-humanities' },
            { label: 'Class 12 · Humanities', targetId: 'class-12-humanities' },
            { label: 'B.Tech semesters', targetId: 'btech-sem' },
            { label: 'GATE CSE', targetId: 'gate-cse' },
            { label: 'Campus placements', targetId: 'placement-tech' },
            { label: 'Aptitude', targetId: 'aptitude' },
            { label: 'SSC CGL', targetId: 'ssc-cgl' },
            { label: 'SSC CHSL', targetId: 'ssc-chsl' },
            { label: 'IBPS PO', targetId: 'ibps-po' },
            { label: 'RBI Grade B', targetId: 'rbi-grade-b' },
            { label: 'SBI PO', targetId: 'sbi-po' },
            { label: 'RRB NTPC', targetId: 'rrb-ntpc' },
            { label: 'RRB ALP', targetId: 'rrb-alp' },
            { label: 'UPSC Prelims', targetId: 'upsc-prelims' },
            { label: 'UGC NET · JRF', targetId: 'ugc-net' },
            { label: 'CTET Teacher', targetId: 'ctet' },
            { label: 'CDS', targetId: 'cds' },
            { label: 'NDA', targetId: 'nda' },
            { label: 'AFCAT', targetId: 'afcat' },
            { label: 'CAT', targetId: 'cat' },
            { label: 'CLAT', targetId: 'clat' },
            { label: 'NEET PG', targetId: 'neet-pg' },
            { label: 'DRDO Scientist', targetId: 'drdo-scientist' },
            { label: 'IELTS', targetId: 'ielts-academic' },
            { label: 'TOEFL', targetId: 'toefl-ibt' },
            { label: 'GRE', targetId: 'gre-general' },
            { label: 'GMAT', targetId: 'gmat-focus' },
            { label: 'SAT', targetId: 'sat' },
            { label: 'PTE', targetId: 'pte-academic' },
            { label: 'Data Analyst', targetId: 'data-analyst' },
            { label: 'Data Engineer', targetId: 'data-engineer' },
            { label: 'DevOps · SRE', targetId: 'devops-engineer' },
            { label: 'Salesforce', targetId: 'salesforce-developer' },
            { label: 'ServiceNow', targetId: 'servicenow-developer' },
            { label: 'SDE', targetId: 'sde' },
            { label: 'Full-stack', targetId: 'fullstack' },
            { label: 'AI / ML', targetId: 'ai-ml' },
            { label: 'Cybersecurity', targetId: 'cybersecurity' },
            { label: 'AWS SAA', targetId: 'aws-saa' },
            { label: 'Azure AZ-104', targetId: 'azure-az104' },
            { label: 'CCNA', targetId: 'ccna' },
            { label: 'Security+', targetId: 'comptia-security-plus' },
            { label: 'PMP', targetId: 'pmp' },
            { label: 'CFA', targetId: 'cfa-level-1' },
          ].map((c) => (
            <button
              key={c.label}
              type="button"
              className="chip static cover-chip"
              onClick={() => onCoverTarget(c.targetId ?? null)}
              aria-label={
                c.targetId
                  ? `Open the ${c.label} syllabus checklist`
                  : `Browse ${c.label} targets`
              }
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
