import { Icon } from './Icon';
import type { CountState } from './Chrome';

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
}: {
  count: CountState | null;
  stats: { targets: number; topics: number; resources: number };
  version: string;
  hasPlan: boolean;
  onStart: () => void;
  onResume: () => void;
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

      <section className="covers">
        <p className="kicker">Covers</p>
        <div className="cover-chips">
          {[
            'School · class 11–12',
            'B.Tech semesters',
            'GATE CSE',
            'Campus placements',
            'SSC CGL / CHSL',
            'IBPS PO & RBI Grade B',
            'SBI PO',
            'UPSC Prelims',
            'NDA · CDS · AFCAT',
            'CAT · CLAT',
            'UGC NET · JRF',
            'CTET Teacher',
            'IELTS · TOEFL · PTE',
            'GRE · GMAT · SAT',
            'Data Analyst',
            'Data Engineer · SRE',
            'Salesforce · ServiceNow',
            'SDE',
            'Full-stack',
            'AI / ML',
            'Cybersecurity',
            'AWS · Azure · CCNA',
            'PMP · CFA · Security+',
          ].map((x) => (
            <span key={x} className="chip static">
              {x}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
