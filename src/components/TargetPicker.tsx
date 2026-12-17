import { useMemo, useState } from 'react';
import { KIND_META } from '../data/catalogue';
import type { Kind, Profile, Target } from '../lib/types';
import { searchTargets } from '../lib/library';
import { StepBar } from './Chrome';
import { Icon } from './Icon';

const ORDER: Kind[] = ['school', 'college', 'govt', 'job', 'international'];

function suggestFor(profile: Profile): string {
  if (profile.stage.startsWith('school-8')) {
    return typeof profile.age === 'number' && profile.age <= 13 ? 'class-8' : 'class-10';
  }
  if (profile.stage.startsWith('school-11')) return 'class-12-science';
  if (profile.stage === 'college') return 'placement-tech';
  if (profile.stage === 'diploma') return 'placement-tech';
  if (profile.stage === 'pg') return 'ai-ml';
  if (profile.stage === 'working') return 'data-analyst';
  if (profile.stage === 'abroad') return 'ielts-academic';
  return 'aptitude';
}

export function TargetPicker({
  targets,
  index,
  profile,
  onPick,
  onContinue,
  onBack,
  initialKind = 'all',
}: {
  targets: Target[];
  index: Map<string, string[]>;
  profile: Profile;
  onPick: (id: string) => void;
  onContinue: () => void;
  onBack: () => void;
  initialKind?: Kind | 'all';
}) {
  const [kind, setKind] = useState<Kind | 'all'>(initialKind);
  const [query, setQuery] = useState('');

  const results = useMemo(() => searchTargets(targets, index, query), [targets, index, query]);
  const filtered = kind === 'all' ? results : results.filter((t) => t.kind === kind);
  const selected = targets.find((t) => t.id === profile.targetId);
  const suggestion = targets.find((t) => t.id === suggestFor(profile));

  const groups = ORDER.map((k) => ({
    kind: k,
    items: filtered.filter((t) => t.kind === k),
  })).filter((g) => g.items.length > 0);

  return (
    <main className="screen step-screen">
      <StepBar step={2} total={4} label="Your aim" onBack={onBack} />
      <div className="panel wide">
        <p className="kicker">The destination</p>
        <h1 className="step-title">What are you aiming for?</h1>
        <p className="step-sub">
          School, college, a government exam or a job. Pick one — we already have the topic list, hours and
          free resources for it.
        </p>

        <div className="target-tools">
          <label className="search">
            <Icon name="search" size={17} />
            <input
              type="text"
              placeholder="Search: SSC, GATE, data analyst, class 10…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search targets"
            />
            {query && (
              <button type="button" className="search-clear" onClick={() => setQuery('')} aria-label="Clear search">
                ×
              </button>
            )}
          </label>
          <div className="tabs" role="tablist" aria-label="Target type">
            {(['all', ...ORDER] as const).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={kind === k}
                className={`tab${kind === k ? ' on' : ''}`}
                onClick={() => setKind(k)}
              >
                {k === 'all' ? 'Everything' : KIND_META[k].label}
              </button>
            ))}
          </div>
        </div>

        <p className="tiny result-count" aria-live="polite">
          {filtered.length} target{filtered.length === 1 ? '' : 's'}
          {query ? ` for “${query}”` : ''}
        </p>

        {groups.map((g) => (
          <section key={g.kind} className="target-group">
            <div className="group-head">
              <h2>{KIND_META[g.kind].label}</h2>
              <span>{KIND_META[g.kind].hint}</span>
            </div>
            <div className="target-grid">
              {g.items.map((t) => {
                const hours = t.topics.reduce((s, x) => s + x.hours, 0);
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`target-card${profile.targetId === t.id ? ' on' : ''}`}
                    onClick={() => onPick(t.id)}
                    aria-pressed={profile.targetId === t.id}
                  >
                    <span className="target-top">
                      <span className="kind-tag">{KIND_META[t.kind].label}</span>
                      <span className="target-meta">
                        {t.topics.length} topics · ~{hours}h
                      </span>
                    </span>
                    <b>{t.name}</b>
                    <span className="target-sub">{t.subtitle}</span>
                    <span className="target-blurb">{t.blurb}</span>
                    {profile.targetId === t.id && <span className="target-check">Selected</span>}
                  </button>
                );
              })}
            </div>
          </section>
        ))}

        {filtered.length === 0 && (
          <div className="empty">
            <b>No target matches that yet.</b>
            <p>
              Try “data”, “SSC”, “GATE” or “class 10”. You can also recalibrate the library from the top
              right to pull in newer entries.
            </p>
            <button type="button" className="btn ghost" onClick={() => { setQuery(''); setKind('all'); }}>
              Clear search
            </button>
          </div>
        )}

        <div className="panel-foot sticky-foot">
          <div className="foot-note">
            {selected ? (
              <>
                <span className="tiny">Selected</span>
                <b>{selected.name}</b>
              </>
            ) : suggestion ? (
              <button
                type="button"
                className="suggest"
                onClick={() => onPick(suggestion.id)}
              >
                <Icon name="spark" size={15} /> Not sure? Most people at your stage start with{' '}
                <b>{suggestion.name}</b>
              </button>
            ) : (
              <span className="tiny">Pick a target to continue.</span>
            )}
          </div>
          <button type="button" className="btn primary" disabled={!selected} onClick={onContinue}>
            Find my syllabus <Icon name="arrow" size={17} />
          </button>
        </div>
      </div>
    </main>
  );
}
