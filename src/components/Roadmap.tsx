import type { ChosenTopic, Level, Plan, Topic } from '../lib/types';
import { fmtDateTime, reasonFor } from '../lib/plan';
import { quoteFor } from '../lib/storage';
import { Ring, Confetti, Reveal } from './Bits';
import { Icon } from './Icon';
import type { CountState } from './Chrome';
import { currentTargets } from '../lib/library';
import { channelsFor, paidSearchLinks } from '../data/resources-extra';
import { useMemo, useState } from 'react';

const PHASE_LABEL: Record<Topic['phase'], string> = {
  foundation: 'Foundation',
  core: 'Core skills',
  practice: 'Practice',
  portfolio: 'Portfolio',
};

type RoadmapTab = 'roadmap' | 'resources' | 'weekly';

export function RoadmapScreen({
  plan,
  count,
  version,
  celebrate = false,
  onRestart,
  onPrint,
  onDownload,
  onCopy,
  roadmapTab,
  onRoadmapTabChange,
}: {
  plan: Plan;
  count: CountState | null;
  version: string;
  celebrate?: boolean;
  onRestart: () => void;
  onPrint: () => void;
  onDownload: () => void;
  onCopy: () => void;
  roadmapTab: RoadmapTab;
  onRoadmapTabChange: (tab: RoadmapTab) => void;
}) {
  const [openWeekItem, setOpenWeekItem] = useState<string | null>(null);
  const quote = quoteFor(plan.target.kind, plan.target.id);
  const topicById = useMemo(() => new Map(plan.target.topics.map((t) => [t.id, t])), [plan.target]);
  const knownByName = new Map<string, Level>();
  [...plan.order, ...plan.known].forEach((c) => {
    if (c.level) knownByName.set(c.topic.name, c.level);
  });

  const start = plan.startHere;
  const startReason = start ? reasonFor(start, knownByName) : '';

  const firstWeeks = plan.order.slice(0, 3).map((c) => c.topic.name);

  // Resources tab: EVERY resource for this target, grouped by subject (topic).
  // Free = the topic's official resource + its YouTube channels.
  // Paid = paid opportunities from the syllabus + per-subject paid course links.
  const subjectResources = useMemo(() => {
    const t = currentTargets().find((x) => x.id === plan.target.id);
    if (!t) return [] as { topic: string; free: Array<{ name: string; url: string; note: string }>; paid: Array<{ name: string; url: string; note: string }> }[];
    return t.topics.map((topic) => {
      const free: Array<{ name: string; url: string; note: string }> = [];
      const seen = new Set<string>();
      const pushFree = (name: string, url: string, note: string) => {
        if (!url || seen.has(url)) return;
        seen.add(url);
        free.push({ name, url, note });
      };
      if (topic.res) pushFree(topic.res.name, topic.res.url, topic.res.note ?? 'Free official resource');
      channelsFor(topic.name, topic.phase).forEach((ch) =>
        pushFree(`${ch.name} (YouTube)`, ch.url, ch.note ?? `Free YouTube channel for ${topic.name}`),
      );
      return { topic: topic.name, free, paid: paidSearchLinks(topic.name) };
    });
  }, [plan.target.id]);

  const paidOpps = useMemo(() => {
    const t = currentTargets().find((x) => x.id === plan.target.id);
    if (!t) return [] as Array<{ name: string; url: string; note: string }>;
    return t.opps
      .filter((o) => /coursera|udemy|linkedin learning|pluralsight/i.test(o.name + ' ' + (o.note ?? '')))
      .map((o) => ({ name: o.name, url: o.url, note: o.note ?? '' }));
  }, [plan.target.id]);

  const freeCount = subjectResources.reduce((s, g) => s + g.free.length, 0);
  const paidCount = paidOpps.length + subjectResources.reduce((s, g) => s + g.paid.length, 0);

  return (
    <main className="screen roadmap-screen">
      {celebrate && <Confetti seed={plan.profile.createdAt} />}

      {/* Tab Navigation */}
      <div className="roadmap-tab-nav" role="tablist" aria-label="Roadmap sections">
        <button
          role="tab"
          aria-selected={roadmapTab === 'roadmap'}
          className={`roadmap-tab-btn ${roadmapTab === 'roadmap' ? 'active' : ''}`}
          onClick={() => onRoadmapTabChange('roadmap')}
        >
          Syllabus to study
        </button>
        <button
          role="tab"
          aria-selected={roadmapTab === 'resources'}
          className={`roadmap-tab-btn ${roadmapTab === 'resources' ? 'active' : ''}`}
          onClick={() => onRoadmapTabChange('resources')}
        >
          Resources
        </button>
        <button
          role="tab"
          aria-selected={roadmapTab === 'weekly'}
          className={`roadmap-tab-btn ${roadmapTab === 'weekly' ? 'active' : ''}`}
          onClick={() => onRoadmapTabChange('weekly')}
        >
          Weekly schedule
        </button>
      </div>

      <div className="roadmap-content">

        {roadmapTab === 'resources' && (
          <section className="block">
            <div className="block-head">
              <div>
                <p className="kicker">For {plan.target.name}</p>
                <h2>Resources to use (free first)</h2>
              </div>
            </div>
            <p className="tiny" style={{ marginBottom: 12, lineHeight: 1.7 }}>
              Use these alongside your syllabus. Start with the free official resource for the topic you are currently studying.
              Don’t collect too many courses — pick one main resource and finish it.
            </p>

            <h3 className="res-sub">Free resources by subject ({freeCount})</h3>
            {subjectResources.map((g) => (
              <div key={g.topic} style={{ marginTop: 14 }}>
                <h4 style={{ fontSize: 13.5, margin: '0 0 8px' }}>{g.topic}</h4>
                <div className="resources-modal-list">
                  {g.free.map((r, i) => (
                    <a key={i} className="resources-modal-item free" href={r.url} target="_blank" rel="noreferrer">
                      <div className="resources-modal-name"><b>{r.name}</b></div>
                      <div className="resources-modal-note">{r.note || 'Free resource for this target.'}</div>
                      <div className="resources-modal-action">Open <Icon name="external" size={12} /></div>
                    </a>
                  ))}
                </div>
              </div>
            ))}

            <h3 className="res-sub" style={{ marginTop: 22 }}>Paid / optional courses by subject ({paidCount})</h3>
            {paidOpps.length > 0 && (
              <div className="resources-modal-list" style={{ marginBottom: 12 }}>
                {paidOpps.map((r, i) => (
                  <a key={i} className="resources-modal-item paid" href={r.url} target="_blank" rel="noreferrer">
                    <div className="resources-modal-name"><b>{r.name}</b> <span className="res-badge">Paid</span></div>
                    <div className="resources-modal-note">{r.note}</div>
                    <div className="resources-modal-action">Open <Icon name="external" size={12} /></div>
                  </a>
                ))}
              </div>
            )}
            {subjectResources.map((g) => (
              <div key={g.topic} style={{ marginTop: 14 }}>
                <h4 style={{ fontSize: 13.5, margin: '0 0 8px' }}>{g.topic}</h4>
                <div className="resources-modal-list">
                  {g.paid.map((r, i) => (
                    <a key={i} className="resources-modal-item paid" href={r.url} target="_blank" rel="noreferrer">
                      <div className="resources-modal-name"><b>{r.name}</b> <span className="res-badge">Paid</span></div>
                      <div className="resources-modal-note">{r.note}</div>
                      <div className="resources-modal-action">Open <Icon name="external" size={12} /></div>
                    </a>
                  ))}
                </div>
              </div>
            ))}

            <div style={{ marginTop: 18 }}>
              <h3 className="res-sub">Official courses, docs & opportunities</h3>
              <div className="opps">
                {plan.target.opps.map((o) => (
                  <a
                    key={o.name}
                    className={`opp${o.timeSensitive ? ' sensitive' : ''}`}
                    href={o.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <div className="opp-top">
                      <span className="opp-provider">{o.provider}</span>
                      {o.timeSensitive && <span className="opp-flag">Time-sensitive</span>}
                    </div>
                    <b>{o.name}</b>
                    <span className="opp-window">{o.window}</span>
                    <span className="opp-note">{o.note}</span>
                    <span className="opp-open">
                      Open <Icon name="external" size={12} />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <p className="tiny disclaimer">
              Windows/deadlines can change — always confirm on the official page. Want more options?{' '}
              <a href="https://www.classcentral.com/" target="_blank" rel="noreferrer">
                Check Class Central (free or paid courses)
              </a>.
            </p>
          </section>
        )}

        {roadmapTab === 'weekly' && (
          <Reveal>
            <section className="block">
              <div className="block-head">
                <div>
                  <p className="kicker">Week by week</p>
                  <h2>Your schedule from next Monday</h2>
                </div>
              </div>
              <p className="tiny">
                {plan.weeks.length} weeks · target pace {plan.weeklyHours}h/week (last week may be shorter)
              </p>
              <p className="tiny weeks-note">
                Each week lists the {plan.studyHours}h of new syllabus. The pink Sunday block is the extra
                3h for backlog, practice or catching up.
              </p>

              <div className="weeks">
                {plan.weeks.map((w) => (
                  <div key={w.n} className="week">
                    <div className="week-head">
                      <b>Week {w.n}</b>
                      <span>
                        {w.start} – {w.end}
                      </span>
                      <span className="week-hours">{w.hours}h</span>
                    </div>
                    <ul>
                      {w.items.map((it, i) => {
                        const key = `${w.n}-${it.topicId}-${i}`;
                        const topic = topicById.get(it.topicId);
                        const subtopics = it.subtopics ?? topic?.subtopics ?? [];
                        const doneSubtopics = it.doneSubtopics ?? plan.profile.knownSubtopics?.[it.topicId] ?? [];
                        const hasSubs = subtopics.length > 0;
                        const open = openWeekItem === key;
                        return (
                          <li key={key} className="week-item-expandable">
                            <button
                              type="button"
                              className="week-item-btn"
                              onClick={() => setOpenWeekItem(open ? null : key)}
                              style={{ cursor: 'pointer' }}
                              aria-expanded={open}
                            >
                              <span className="wk-box" aria-hidden="true" />
                              <span className="wk-name">
                                {it.name}
                                {it.part && <em> {it.part}</em>}
                                <span className="week-sub-count">
                                  {open ? 'Hide details' : hasSubs ? `Show ${subtopics.length} chapters` : 'Show details'}
                                </span>
                              </span>
                              <span className="wk-h">{it.hours}h</span>
                            </button>
                            {open && (
                              <div className="week-subtopics open">
                                {hasSubs ? (
                                  <>
                                    <p className="tiny" style={{ margin: '4px 0 6px' }}>
                                      Chapters inside "{it.name}" {doneSubtopics.length > 0 ? `(already done: ${doneSubtopics.length}/${subtopics.length})` : ''}:
                                    </p>
                                    <ul className="week-subtopics-list">
                                      {subtopics.map((sub) => {
                                        const done = doneSubtopics.includes(sub);
                                        return (
                                          <li key={sub} className={done ? 'done' : ''}>
                                            <span aria-hidden="true">{done ? '✓' : '•'}</span>
                                            <span>{sub}</span>
                                          </li>
                                        );
                                      })}
                                    </ul>
                                  </>
                                ) : (
                                  <p className="tiny" style={{ margin: 0, lineHeight: 1.6 }}>
                                    Chapter list not added yet for this topic. Use the resource link and cover: basics → practice → small project/questions for <b>{it.name}</b>.
                                  </p>
                                )}
                              </div>
                            )}
                          </li>
                        );
                      })}
                      <li className="sun">
                        <span className="sun-badge small">+3h</span>
                        <span className="wk-name">Sunday · backlog, practice, carry-forward</span>
                      </li>
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {/* Default: roadmap view */}
        {roadmapTab === 'roadmap' && (
          <div>
            <header className="result-head">
              <div className="result-intro">
                <p className="kicker">Your roadmap · generated {fmtDateTime(plan.generatedAt)}</p>
                <h1>{plan.target.name}</h1>
                <p className="result-sub">
                  {plan.target.subtitle} · {plan.profile.stageDetail || 'your stage'} →{' '}
                  {plan.weeks.length} weeks (planned pace {plan.weeklyHours}h/week; final week may be shorter)
                </p>
                <div className="result-chips">
                  <span className="chip static on">{plan.band}</span>
                  <span className="chip static">{plan.totalRemaining}h of topics left</span>
                  <span className="chip static">
                    {plan.profile.hoursPerDay}h × 6 + 3h Sunday
                  </span>
                  {plan.target.eligibility && (
                    <span className="chip static">
                      {plan.target.eligibility.education}
                    </span>
                  )}
                </div>
              </div>
              <div className="result-ring">
                <Ring pct={plan.readiness} caption="ready" />
                <p className="tiny">{plan.coverage}</p>
              </div>
            </header>

            <div className="result-actions">
              <button type="button" className="btn primary" onClick={onPrint}>
                <Icon name="print" size={16} /> Print / save PDF
              </button>
              <button type="button" className="btn ghost" onClick={onDownload}>
                <Icon name="download" size={16} /> JSON
              </button>
              <button type="button" className="btn ghost" onClick={onCopy}>
                <Icon name="copy" size={16} /> Copy summary
              </button>
            </div>

            {start ? (
              <section className="start-card">
                <div className="start-top">
                  <span className="start-flag">
                    <Icon name="spark" size={14} /> Start here
                  </span>
                  <span className="tiny">
                    {start.remainingHours}h left · {PHASE_LABEL[start.topic.phase]}
                  </span>
                </div>
                <h2>{start.topic.name}</h2>
                <p className="start-reason">{startReason}</p>
                <div style={{ marginTop: 10, fontSize: 13, lineHeight: 1.7, color: 'var(--ink-2)' }}>
                  <b>Why this matters for you:</b> {start.topic.why} {' '}
                  {plan.profile.stageDetail ? `Since you selected "${plan.profile.stageDetail}", this is a practical next step for your current level.` : `This is a practical next step for your current level.`}
                </div>
                <div style={{ marginTop: 8, fontSize: 12.5, lineHeight: 1.7, color: 'var(--muted)' }}>
                  <b>What to do now:</b> Study this topic first, then practice small questions/examples. After that, move to the next topic in the syllabus tab.
                </div>
                <div className="start-foot">
                  {start.topic.res && (
                    <a className="res-link" href={start.topic.res.url} target="_blank" rel="noreferrer">
                      Start with: {start.topic.res.name} <Icon name="external" size={13} />
                    </a>
                  )}
                </div>
              </section>
            ) : (
              <section className="start-card calm">
                <span className="start-flag">
                  <Icon name="check" size={14} /> Nothing left in the core plan
                </span>
                <h2>You have covered every topic for this target.</h2>
                <p className="start-reason">
                  Use the Sunday blocks to keep them warm, and re-run the assessment after a few weeks to see
                  what changed.
                </p>
              </section>
            )}

            <Reveal>
              <section className="block">
                <div className="block-head">
                  <div>
                    <p className="kicker">Everything expected of you</p>
                    <h2>The full plan, in order</h2>
                  </div>
                  <span className="tiny">{plan.order.length} topics · {plan.totalRemaining}h</span>
                </div>

                <ol className="topic-list plan-list">
                  {plan.order.map((c) => (
                    <PlanRow
                      key={c.topic.id}
                      item={c}
                      knownByName={knownByName}
                      isStart={start?.topic.id === c.topic.id}
                    />
                  ))}
                </ol>
              </section>
            </Reveal>

            <Reveal>
              <section className="block">
                <div className="block-head">
                  <div>
                    <p className="kicker">How to use this plan</p>
                    <h2>Simple way to follow it</h2>
                  </div>
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.8, color: 'var(--ink-2)' }}>
                  <li><b>Step 1:</b> Start with the “Start here” topic above. Don’t jump randomly.</li>
                  <li><b>Step 2:</b> Open the <b>Weekly schedule</b> tab to see what to do each week.</li>
                  <li><b>Step 3:</b> Open the <b>Resources</b> tab for free courses/docs for this exact target.</li>
                  <li><b>Step 4:</b> Use Sunday (+3h) to revise, finish backlog, or practice questions/projects.</li>
                </ul>
              </section>
            </Reveal>

            {plan.notes.length > 0 && (
              <section className="notes">
                <p className="kicker">Worth knowing</p>
                {plan.notes.map((n) => (
                  <p key={n} className="note">
                    <Icon name="alert" size={14} /> {n}
                  </p>
                ))}
              </section>
            )}

            {plan.known.length > 0 && (
              <Reveal>
                <section className="block">
                  <div className="block-head">
                    <div>
                      <p className="kicker">Already strong</p>
                      <h2>Kept warm, not re-taught</h2>
                    </div>
                  </div>
                  <ul className="known-list">
                    {plan.known.map((c) => (
                      <li key={c.topic.id}>
                        <span className="known-dot" aria-hidden="true" />
                        <span>{c.topic.name}</span>
                        <em>{c.level}</em>
                      </li>
                    ))}
                  </ul>
                  <p className="tiny disclaimer">
                    These are left out of the study weeks. If you marked something too high, go back and change
                    it — the weeks recalculate instantly.
                  </p>
                </section>
              </Reveal>
            )}

            <section className="quote-block">
              <p className="quote-text">“{quote.text}”</p>
              <p className="quote-author">— {quote.author}</p>
            </section>

            <section className="result-foot">
              <div>
                <b>{plan.target.name}</b>
                <span>
                  Generated {fmtDateTime(plan.generatedAt)} · library v{version}
                </span>
              </div>
              <div className="foot-right">
                {count && (
                  <span className="tiny">
                    {new Intl.NumberFormat('en-IN').format(count.value)}{' '}
                    {count.value === 1 ? 'person has' : 'people have'} started upskilling
                  </span>
                )}
                <button type="button" className="btn ghost small" onClick={onRestart}>
                  Start a new assessment
                </button>
              </div>
            </section>

            <p className="sr-only" aria-live="polite">
              Roadmap ready. Start with {start?.topic.name ?? 'the maintenance blocks'}. First weeks:{' '}
              {firstWeeks.join(', ')}.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

function PlanRow({
  item,
  knownByName,
  isStart,
}: {
  item: ChosenTopic;
  knownByName: Map<string, Level>;
  isStart: boolean;
}) {
  const level = item.level;
  const status = level ? `${level} · keep warm` : 'To learn';
  const why = isStart ? reasonFor(item, knownByName) : item.topic.why;
  return (
    <li className={`plan-row${isStart ? ' is-start' : ''}`}>
      <span className={`plan-box${level ? ' on' : ''}`} aria-hidden="true">
        {level ? '✓' : ''}
      </span>
      <div className="plan-main">
        <div className="plan-line">
          <b>{item.topic.name}</b>
          {isStart && <span className="mini-flag">Start here</span>}
          <span className={`phase-chip ${item.topic.phase}`}>{PHASE_LABEL[item.topic.phase]}</span>
          <span className={`status${level ? ' known' : ''}`}>{status}</span>
          <span className="plan-hours">{item.remainingHours}h left</span>
        </div>
        <p className="plan-why">
          <b style={{ color: 'var(--ink-2)' }}>Why it matters:</b> {why}
        </p>
        <p className="plan-why" style={{ marginTop: 2 }}>
          <b style={{ color: 'var(--ink-2)' }}>What to do:</b> {level
            ? `You marked this as ${level}. Revise it quickly and practice a few questions so you don't forget it.`
            : `Learn the basics, then practice small examples/questions. Use the linked resource below.`}
        </p>
        {item.topic.subtopics && item.topic.subtopics.length > 0 && (
          <details className="plan-subtopics">
            <summary>See chapters inside this topic ({item.topic.subtopics.length})</summary>
            <ul>
              {item.topic.subtopics.map((sub) => (
                <li key={sub}>{sub}</li>
              ))}
            </ul>
          </details>
        )}
        {item.topic.res && (
          <a className="res-link small" href={item.topic.res.url} target="_blank" rel="noreferrer">
            Resource: {item.topic.res.name} <Icon name="external" size={12} />
          </a>
        )}
      </div>
    </li>
  );
}