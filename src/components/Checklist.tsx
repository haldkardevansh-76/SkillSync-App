import { useMemo, useState } from 'react';
import type { Level, Profile, Target, Topic } from '../lib/types';
import { LEVEL_LABEL } from '../lib/plan';
import { StepBar } from './Chrome';
import { Icon } from './Icon';
import { Stepper } from './Bits';

function defaultSubtopics(topic: Topic): string[] {
  const name = topic.name.replace(/·.*/,'').trim();
  return [
    `${name} — basics & key terms`,
    `${name} — core concepts`,
    `${name} — hands-on practice`,
    `${name} — common mistakes & revision`,
  ];
}

const PHASES: { id: Topic['phase']; label: string; hint: string }[] = [
  { id: 'foundation', label: 'Foundation', hint: 'The base everything else sits on' },
  { id: 'core', label: 'Core skills', hint: 'What the target actually requires' },
  { id: 'practice', label: 'Practice & papers', hint: 'Where marks and confidence come from' },
  { id: 'portfolio', label: 'Portfolio', hint: 'What you show to get picked' },
];

export function Checklist({
  target,
  profile,
  onChange,
  onSubmit,
  onBack,
}: {
  target: Target;
  profile: Profile;
  onChange: (patch: Partial<Profile>) => void;
  onSubmit: () => void;
  onBack: () => void;
}) {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const known = profile.known;
  const knownSubs = profile.knownSubtopics;
  const selectedCount = Object.keys(known).length;

  const groups = useMemo(
    () =>
      PHASES.map((p) => ({
        ...p,
        items: target.topics.filter(
          (t) =>
            t.phase === p.id &&
            (!query.trim() || t.name.toLowerCase().includes(query.trim().toLowerCase()))
        ),
      })).filter((g) => g.items.length > 0),
    [target, query]
  );

  const toggleTopic = (id: string) => {
    const next = { ...known };
    if (next[id]) delete next[id];
    else next[id] = 'basic';
    onChange({ known: next });
  };

  const toggleExpand = (id: string) => setExpanded((p) => ({ ...p, [id]: !p[id] }));

  const toggleAllSubtopics = (topicId: string, subs: string[]) => {
    const current = knownSubs[topicId] ?? [];
    const allChecked = subs.length > 0 && subs.every((s) => current.includes(s));
    const next = allChecked ? [] : [...subs];
    const newKnown = { ...known };
    if (next.length === 0) delete newKnown[topicId];
    else newKnown[topicId] = 'advanced';
    onChange({ knownSubtopics: { ...knownSubs, [topicId]: next }, known: newKnown });
  };

  const setLevel = (id: string, level: Level) => {
    onChange({ known: { ...known, [id]: level } });
  };

  /** Toggle a specific subtopic within a topic */
  const toggleSubtopic = (topicId: string, subtopicName: string, totalSubtopics: string[]) => {
    const current = knownSubs[topicId] ?? [];
    const has = current.includes(subtopicName);
    const next = has ? current.filter((s) => s !== subtopicName) : [...current, subtopicName];

    const totalSubs = totalSubtopics.length || 1;

    // Calculate auto-level based on progress
    let autoLevel: Level | undefined;
    if (next.length === 0) {
      autoLevel = undefined; // no level if nothing checked
    } else if (next.length >= totalSubs) {
      autoLevel = 'advanced';
    } else if (next.length / totalSubs >= 0.5) {
      autoLevel = 'working';
    } else {
      autoLevel = 'basic';
    }

    // Build the new known object
    const newKnown: Record<string, Level> = { ...known };
    if (autoLevel) {
      newKnown[topicId] = autoLevel;
    } else {
      delete newKnown[topicId];
    }

    onChange({
      knownSubtopics: { ...knownSubs, [topicId]: next },
      known: newKnown,
    });
  };

  const getSubProgress = (topic: Topic): { checked: string[]; total: number; pct: number } => {
    if (!topic.subtopics || topic.subtopics.length === 0) return { checked: [], total: 0, pct: 0 };
    const checked = knownSubs[topic.id] ?? [];
    const total = topic.subtopics.length;
    return { checked, total, pct: total > 0 ? Math.round((checked.length / total) * 100) : 0 };
  };

  const weekly = Math.round((profile.hoursPerDay * 6 + 3) * 10) / 10;

  return (
    <main className="screen step-screen">
      <StepBar step={4} total={4} label="Your starting point" onBack={onBack} />
      <div className="panel wide">
        <p className="kicker">Tick what you already know</p>
        <h1 className="step-title">What have you already learned?</h1>
        <p className="step-sub">
          Tap a topic name to expand/collapse its chapters. Tick the chapters you already know (or use the square box to select all). This makes the roadmap more accurate.
        </p>

        <div className="checklist-tools">
          <div className="cl-progress">
            <b>
              {selectedCount} of {target.topics.length}
            </b>
            <span>topics started</span>
            <div className="mini-rail">
              <i style={{ width: `${(selectedCount / target.topics.length) * 100}%` }} />
            </div>
          </div>
          <label className="search small">
            <Icon name="search" size={16} />
            <input
              type="search"
              placeholder="Find a topic…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Filter topics"
            />
          </label>
        </div>

        <div className="cl-scroll">
          {groups.map((g) => (
            <section key={g.id} className="cl-group">
              <div className="cl-head">
                <h2>{g.label}</h2>
                <span>{g.hint}</span>
              </div>
              {g.items.map((t) => {
                const level = known[t.id];
                const subs = (t.subtopics && t.subtopics.length > 0) ? t.subtopics : defaultSubtopics(t);
                const hasSubs = subs.length > 0;
                const subProgress = hasSubs ? getSubProgress({ ...t, subtopics: subs } as Topic) : null;

                const isExpanded = expanded[t.id] ?? false;
                return (
                  <div key={t.id} className={`topic-row${level || subProgress?.checked.length ? ' on' : ''}`}>
                    <div className="topic-main" style={{ cursor: 'pointer' }} title={t.why}>
                      <button
                        type="button"
                        className="tick"
                        aria-label={`Select all chapters for ${t.name}`}
                        onClick={(e) => { e.stopPropagation(); hasSubs ? toggleAllSubtopics(t.id, subs) : toggleTopic(t.id); }}
                        style={{ cursor: 'pointer' }}
                      >
                        {(level || subProgress?.checked.length) ? <Icon name="check" size={12} stroke={2.4} /> : ''}
                      </button>
                      <button type="button" className="topic-name" style={{ background:'none',border:0,padding:0,textAlign:'left',cursor:'pointer',font:'inherit',color:'inherit' }} onClick={() => toggleExpand(t.id)} aria-expanded={isExpanded}>
                        {t.name}
                        {subProgress && subProgress.checked.length > 0 && (
                          <span className="sub-progress-chip">
                            {subProgress.checked.length}/{subProgress.total} chapters
                          </span>
                        )}
                      </button>
                      <span className="topic-hours">{t.hours}h</span>
                      <button type="button" className={`expand-arrow${isExpanded ? ' open' : ''}`} aria-label={isExpanded ? `Collapse ${t.name}` : `Expand ${t.name}`} onClick={() => toggleExpand(t.id)}>
                        <Icon name="arrow" size={14} />
                      </button>
                    </div>

                    {/* For topics WITHOUT subtopics: show 3-level buttons */}
                    {!hasSubs && (
                      <div className="level-row open">
                        <span className="level-label">Your level (pick one):</span>
                        <div className="segmented">
                          {(['basic', 'working', 'advanced'] as Level[]).map((l) => (
                            <button
                              key={l}
                              type="button"
                              className={level === l ? 'on' : ''}
                              onClick={() => setLevel(t.id, l)}
                              aria-pressed={level === l}
                            >
                              {LEVEL_LABEL[l]}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* For topics WITH subtopics: show chapters when expanded */}
                    {hasSubs && isExpanded && (
                      <div className="subtopic-list">
                        <p className="subtopic-label">
                          Chapters inside this topic (tick the ones you already know)
                          <span className="subtopic-pct">{subProgress!.pct}% done</span>
                        </p>
                        <ul>
                          {subs.map((sub) => {
                            const checked = subProgress!.checked.includes(sub);
                            return (
                              <li key={sub}>
                                <label className={`subtopic-item${checked ? ' on' : ''}`}>
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleSubtopic(t.id, sub, subs)}
                                  />
                                  <span>{sub}</span>
                                </label>
                              </li>
                            );
                          })}
                        </ul>
                        <div className="subtopic-footer">
                          <span className="tiny">
                            {subProgress!.checked.length === 0
                              ? 'No chapters selected yet — full topic time will be added to your plan.'
                              : subProgress!.pct >= 100
                                ? 'All chapters selected — marked as Advanced (kept for revision only).'
                                : subProgress!.pct >= 50
                                  ? 'Half or more selected — marked as Working level (some time still added).'
                                  : 'A few selected — marked as Basic level (most time still added).'}
                          </span>
                          {subProgress!.checked.length > 0 && (
                            <button
                              type="button"
                              className="linkish small"
                              onClick={() => {
                                const nextKnown = { ...known };
                                delete nextKnown[t.id];
                                onChange({
                                  knownSubtopics: { ...knownSubs, [t.id]: [] },
                                  known: nextKnown,
                                });
                              }}
                            >
                              Clear all
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </section>
          ))}
          {groups.length === 0 && (
            <p className="empty-line">No topic matches &ldquo;{query}&rdquo;. Clear the search to see all of them.</p>
          )}
        </div>

        <div className="time-block">
          <div className="time-head">
            <div>
              <p className="kicker">Time you can give</p>
              <h2>Monday to Saturday</h2>
              <p className="tiny">Be honest here — the plan stretches or compresses around this number.</p>
            </div>
            <Stepper
              value={profile.hoursPerDay}
              onChange={(n) => onChange({ hoursPerDay: n })}
              label="Study hours per day, Monday to Saturday"
            />
          </div>
          <div className="sunday">
            <span className="sun-badge">+3h</span>
            <div>
              <b>Sunday is added automatically</b>
              <span>Reserved for backlog, practice and anything the week pushed forward.</span>
            </div>
            <b className="sun-total">{weekly}h / week</b>
          </div>
          <div style={{ marginTop: 14 }}>
            <label className="field-label" htmlFor="max-weeks">Max weeks for schedule (optional)</label>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <input
                id="max-weeks"
                className="text-input"
                type="number"
                min={1}
                max={104}
                placeholder="e.g. 12"
                value={profile.maxWeeks ?? ''}
                onChange={(e) => {
                  const v = e.target.value;
                  if (v === '') { onChange({ maxWeeks: undefined }); return; }
                  const n = Number(v);
                  if (Number.isFinite(n) && n > 0) onChange({ maxWeeks: Math.min(104, Math.floor(n)) });
                }}
                style={{ maxWidth: 180 }}
              />
              <span className="tiny">Leave empty for automatic schedule length.</span>
            </div>
            <p className="tiny" style={{ marginTop: 6 }}>
              If your plan is longer than this limit, SkillSync will increase the weekly pace to fit it (and show a note).
            </p>
          </div>
        </div>

        <div className="panel-foot sticky-foot">
          <div className="foot-note">
            <span className="tiny">{profile.hoursPerDay}h × 6 days + 3h Sunday</span>
            <b>{weekly} hours every week</b>
          </div>
          <button type="button" className="btn primary" onClick={onSubmit}>
            Show my roadmap <Icon name="arrow" size={17} />
          </button>
        </div>
      </div>
    </main>
  );
}