import type { Level, Plan, Topic } from '../lib/types';
import { fmtDateTime, LEVEL_LABEL, reasonFor } from '../lib/plan';
import { quoteFor } from '../lib/storage';
import { SOURCES_CHECKED } from '../data/catalogue';
import type { CountState } from './Chrome';

const PHASE_LABEL: Record<Topic['phase'], string> = {
  foundation: 'Foundation',
  core: 'Core skills',
  practice: 'Practice & papers',
  portfolio: 'Portfolio',
};
const PHASE_ORDER: Topic['phase'][] = ['foundation', 'core', 'practice', 'portfolio'];

export function PrintDoc({
  plan,
  version,
  count,
}: {
  plan: Plan;
  version: string;
  count: CountState | null;
}) {
  const quote = quoteFor(plan.target.kind, plan.target.id);
  const knownByName = new Map<string, Level>();
  [...plan.order, ...plan.known].forEach((c) => {
    if (c.level) knownByName.set(c.topic.name, c.level);
  });
  const stages = PHASE_ORDER.map((p) => ({
    phase: p,
    items: plan.order.filter((c) => c.topic.phase === p),
  })).filter((g) => g.items.length > 0);
  const knownSummary =
    plan.known.length > 0
      ? plan.known
          .map((c) => `${c.topic.name.split(' · ')[0]} (${c.level ? LEVEL_LABEL[c.level] : 'known'})`)
          .join(', ')
      : 'Nothing ticked yet';

  return (
    <article className="print-doc">
      <header className="print-head">
        <div className="print-brand">
          Skill<span>Sync</span><i>.</i>
        </div>
        <div className="print-head-right">
          <span>Personalised study roadmap</span>
          <span>{fmtDateTime(plan.generatedAt)}</span>
        </div>
      </header>

      <div className="print-title">
        <p className="print-kicker">Roadmap for</p>
        <h1>{plan.target.name}</h1>
        <p className="print-sub">
          {plan.target.subtitle} · {plan.weeks.length} weeks · {plan.weeklyHours} hours per week
        </p>
      </div>

      <div className="print-cols">
        <section>
          <h2>What you told us</h2>
          <table className="print-kv">
            <tbody>
              <tr>
                <th>Age</th>
                <td>{plan.profile.age || '—'}</td>
              </tr>
              <tr>
                <th>Studying</th>
                <td>{plan.profile.stageDetail || plan.profile.stage || '—'}</td>
              </tr>
              <tr>
                <th>Aiming for</th>
                <td>
                  {plan.target.name} <span className="muted">({plan.target.group})</span>
                </td>
              </tr>
              <tr>
                <th>Already know</th>
                <td>{knownSummary}</td>
              </tr>
              <tr>
                <th>Mon–Sat</th>
                <td>{plan.profile.hoursPerDay}h per day</td>
              </tr>
              <tr>
                <th>Sunday</th>
                <td>+3h · backlog, practice, carry-forward</td>
              </tr>
              <tr>
                <th>Weekly total</th>
                <td>{plan.weeklyHours}h</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section>
          <h2>Where you are now</h2>
          <div className="print-level">
            <div className="print-ring">
              <b>{plan.readiness}%</b>
            </div>
            <div>
              <b className="print-band">{plan.band}</b>
              <p className="muted small">
                {plan.coverage}
                <br />
                {plan.totalRemaining}h of topics left at {plan.weeklyHours}h per week
              </p>
            </div>
          </div>
          <div className="print-next">
            <p className="print-kicker">Start here</p>
            <b>{plan.startHere?.topic.name ?? 'Maintenance only'}</b>
            <p>
              {plan.startHere
                ? reasonFor(plan.startHere, knownByName)
                : 'Every topic is covered. Keep the Sunday blocks for revision.'}
            </p>
          </div>
          {plan.notes.map((n) => (
            <p key={n} className="print-note">
              Note: {n}
            </p>
          ))}
        </section>
      </div>

      <section className="print-section">
        <h2>Everything expected of you</h2>
        <p className="print-hint">
          Every topic for this target, in the order it should be studied. Hours are the time left after
          what you already know.
        </p>
        {stages.map((g) => (
          <div key={g.phase} className="print-phase">
            <h3>{PHASE_LABEL[g.phase]}</h3>
            <table className="print-table">
              <thead>
                <tr>
                  <th className="c-box" />
                  <th>Topic</th>
                  <th className="c-status">Status</th>
                  <th className="c-hours">Time</th>
                  <th>Why it is here</th>
                </tr>
              </thead>
              <tbody>
                {g.items.map((c) => (
                  <tr key={c.topic.id}>
                    <td className="c-box">
                      <span className="pbox" />
                    </td>
                    <td>
                      <b>{c.topic.name}</b>
                      {plan.startHere?.topic.id === c.topic.id && <em className="pflag"> start here</em>}
                      {c.topic.subtopics && c.topic.subtopics.length > 0 && (
                        <div className="pres" style={{ marginTop: 2 }}>
                          <span style={{ fontWeight: 600 }}>Chapters:</span> {c.topic.subtopics.join(', ')}
                        </div>
                      )}
                      {c.topic.res && (
                        <div className="pres">
                          {c.topic.res.name} · {c.topic.res.url}
                        </div>
                      )}
                    </td>
                    <td className="c-status">
                      {c.level ? LEVEL_LABEL[c.level] : 'Not started'}
                    </td>
                    <td className="c-hours">{c.remainingHours}h</td>
                    <td>{c.topic.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </section>

      <section className="print-section keep">
        <h2>Week by week</h2>
        <table className="print-table weeks-table">
          <thead>
            <tr>
              <th className="c-week">Week</th>
              <th>Dates</th>
              <th>What to do</th>
              <th className="c-hours">Hours</th>
            </tr>
          </thead>
          <tbody>
            {plan.weeks.map((w) => (
              <tr key={w.n}>
                <td className="c-week">Week {w.n}</td>
                <td>{`${w.start} – ${w.end}`}</td>
                <td>
                  {w.items.map((it, i) => (
                    <div key={`${it.topicId}-${i}`} className="pweek-item">
                      <span className="pbox small" /> {it.name}
                      {it.part ? ` · ${it.part}` : ''} <span className="muted">({it.hours}h)</span>
                      {it.subtopics && it.subtopics.length > 0 && (
                        <div className="muted small" style={{ marginLeft: 16, marginTop: 2, lineHeight: 1.5 }}>
                          Chapters: {it.subtopics.map((s) => `${(it.doneSubtopics ?? []).includes(s) ? '✓ ' : ''}${s}`).join(' · ')}
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="pweek-item sun">
                    <span className="pbox small" /> Sunday · backlog, practice, carry-forward (3h)
                  </div>
                </td>
                <td className="c-hours">{w.hours + 3}h</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="print-section keep">
        <h2>Free courses and windows</h2>
        <ul className="print-opps">
          {plan.target.opps.map((o) => (
            <li key={o.name}>
              <b>{o.name}</b> · {o.provider} — {o.window}
              <div className="muted small">
                {o.note} {o.url}
              </div>
            </li>
          ))}
        </ul>
        <p className="print-hint">
          Windows change. The official page is the source of truth. All links checked on {SOURCES_CHECKED}.
        </p>
      </section>

      {plan.known.length > 0 && (
        <section className="print-section keep">
          <h2>Already strong — kept warm, not re-taught</h2>
          <p className="small">
            {plan.known
              .map((c) => `${c.topic.name} (${c.level ? LEVEL_LABEL[c.level] : 'known'})`)
              .join(' · ')}
          </p>
        </section>
      )}

      {plan.target.eligibility && (
        <section className="print-section keep">
          <h2>Eligibility to verify</h2>
          <p className="small">
            {plan.target.eligibility.education} · typical age {plan.target.eligibility.minAge}–
            {plan.target.eligibility.maxAge}. {plan.target.eligibility.note}
          </p>
        </section>
      )}

      <section className="print-quote">
        <p>“{quote.text}”</p>
        <span>— {quote.author}</span>
      </section>

      <footer className="print-foot">
        <span>
          SkillSync · library v{version} · sources checked {SOURCES_CHECKED}
        </span>
        <span>
          {count ? `Roadmap #${new Intl.NumberFormat('en-IN').format(count.value)} · ` : ''}
          Generated on this device · nothing uploaded
        </span>
      </footer>
    </article>
  );
}
