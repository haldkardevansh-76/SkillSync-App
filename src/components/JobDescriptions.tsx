import { useMemo, useState } from 'react';
import { StepBar } from './Chrome';
import { Icon } from './Icon';
import { JOBS, JOB_CATEGORIES, type JobProfile } from '../data/jobs';

export function JobDescriptions({
  onBack,
  onOpenTarget,
}: {
  onBack: () => void;
  onOpenTarget: (targetId: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected: JobProfile | null = JOBS.find((j) => j.id === selectedId) ?? null;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOBS.filter((j) => {
      if (category !== 'All' && j.category !== category) return false;
      if (!q) return true;
      const hay = `${j.title} ${j.category} ${j.summary} ${j.skills.join(' ')} ${j.tools.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, category]);

  // ------------------------------------------------------------ detail view
  if (selected) {
    const j = selected;
    return (
      <main className="screen step-screen">
        <StepBar step={2} total={2} label="Job descriptions" onBack={() => setSelectedId(null)} />
        <div className="panel wide">
          <button type="button" className="back" onClick={() => setSelectedId(null)}>
            <Icon name="back" size={15} /> All jobs
          </button>

          <p className="kicker" style={{ marginTop: 10 }}>{j.category}</p>
          <h1 className="step-title">{j.title}</h1>
          <p className="step-sub">{j.tagline} — {j.summary}</p>

          <div className="skill-chips" style={{ marginTop: 12 }}>
            <span className="chip static">Work: {j.workModes}</span>
          </div>

          <h3 className="res-sub" style={{ marginTop: 22 }}>What the job actually involves</h3>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.75, color: 'var(--ink-2)' }}>
            {j.dayToDay.map((d) => <li key={d}>{d}</li>)}
          </ul>

          <h3 className="res-sub">What you'll work with</h3>
          <div className="skill-chips">
            {j.workWith.map((w) => <span key={w} className="chip static">{w}</span>)}
          </div>

          <h3 className="res-sub">Kind of work</h3>
          <p style={{ fontSize: 13.5, lineHeight: 1.7, color: 'var(--ink-2)', margin: 0 }}>{j.workStyle}</p>

          <h3 className="res-sub">Skills employers expect</h3>
          <div className="skill-chips">
            {j.skills.map((s) => <span key={s} className="chip static on">{s}</span>)}
          </div>

          <h3 className="res-sub">Tools you will use</h3>
          <div className="skill-chips">
            {j.tools.map((s) => <span key={s} className="chip static">{s}</span>)}
          </div>

          <h3 className="res-sub">Expected pay in India</h3>
          <div className="cmp-table" style={{ marginTop: 0 }}>
            <div className="cmp-row cmp-row-head">
              <span>Level</span>
              <span>Indicative range</span>
              <span />
            </div>
            {j.pay.map((p) => (
              <div className="cmp-row" key={p.level}>
                <span className="cmp-label">{p.level}</span>
                <span style={{ gridColumn: 'span 2', fontWeight: 600 }}>{p.range}</span>
              </div>
            ))}
          </div>
          <p className="tiny" style={{ marginTop: 6 }}>
            Indicative 2025–26 market ranges (CTC unless stated). Product companies and metros sit at the top; always verify on the linked portals.
          </p>

          <h3 className="res-sub">Growth path</h3>
          <p style={{ fontSize: 13.5, lineHeight: 1.7, color: 'var(--ink-2)', margin: 0 }}>{j.growth}</p>

          <h3 className="res-sub">How to start (in order)</h3>
          <ol style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.8, color: 'var(--ink-2)' }}>
            {j.howToStart.map((s) => <li key={s}>{s}</li>)}
          </ol>

          {j.certifications && j.certifications.length > 0 && (
            <>
              <h3 className="res-sub">Certifications that help</h3>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.9 }}>
                {j.certifications.map((c) => (
                  <li key={c.name}>
                    <a className="res-link" href={c.url} target="_blank" rel="noreferrer">
                      {c.name} <Icon name="external" size={12} />
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h3 className="res-sub">Official references & apply links</h3>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.9 }}>
            {j.links.map((l) => (
              <li key={l.name}>
                <a className="res-link" href={l.url} target="_blank" rel="noreferrer">
                  {l.name} <Icon name="external" size={12} />
                </a>
              </li>
            ))}
          </ul>

          {j.relatedTargetId && (
            <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button type="button" className="btn primary" onClick={() => onOpenTarget(j.relatedTargetId!)}>
                <Icon name="spark" size={15} /> Start the {j.relatedTargetLabel ?? 'related'} roadmap
              </button>
            </div>
          )}
        </div>
      </main>
    );
  }

  // -------------------------------------------------------------- list view
  return (
    <main className="screen step-screen">
      <StepBar step={2} total={2} label="Job descriptions" onBack={onBack} />
      <div className="panel wide">
        <p className="kicker">Job descriptions</p>
        <h1 className="step-title">Every role, honestly explained</h1>
        <p className="step-sub">
          What the job involves day to day, the skills employers expect, indicative pay in India, and exactly how
          to start. Tap any job — no account, no leaving the page.
        </p>

        <label className="field-label" htmlFor="job-search" style={{ marginTop: 18 }}>Search jobs</label>
        <input
          id="job-search"
          className="text-input"
          type="search"
          placeholder="Try ‘data’, ‘cloud’, ‘bank’, ‘designer’…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ maxWidth: '100%' }}
        />

        <div className="chip-grid" style={{ marginTop: 14 }} role="group" aria-label="Job category">
          {JOB_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip${category === c ? ' on' : ''}`}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <p className="tiny result-count">
          {filtered.length} role{filtered.length === 1 ? '' : 's'} · pay ranges are indicative, India 2025–26
        </p>

        {filtered.length === 0 ? (
          <p className="empty-line">No job matches “{query}”. Clear the search to see all roles.</p>
        ) : (
          <div className="target-grid" style={{ marginTop: 14 }}>
            {filtered.map((j) => (
              <button
                key={j.id}
                type="button"
                className="target-card"
                onClick={() => setSelectedId(j.id)}
                aria-label={`View details for ${j.title}`}
              >
                <span className="target-top">
                  <span className="kind-tag">{j.category}</span>
                  <span className="target-meta">{j.pay[0]?.range ?? ''}</span>
                </span>
                <b>{j.title}</b>
                <span className="target-blurb">{j.tagline}</span>
                <span className="target-check">View skills, pay & how to start →</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
