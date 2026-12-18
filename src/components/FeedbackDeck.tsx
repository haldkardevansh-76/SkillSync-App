import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import {
  loadFeedbacks,
  loadFeedbacksSync,
  saveFeedback,
  FEEDBACK_SHARED,
  type FeedbackEntry,
} from '../lib/feedback';

interface Sample {
  name: string;
  role: string;
  rating: number;
  text: string;
  tag: string;
}

/** Placeholder entries shown until real feedback replaces them one by one. */
const SAMPLES: Sample[] = [
  {
    name: 'Ananya Sharma',
    role: 'Final-year CSE student',
    rating: 5,
    tag: 'GATE CSE',
    text: 'I finally stopped hopping between random YouTube roadmaps. Tick what you know, get a dated plan — my preparation became a checklist, not chaos.',
  },
  {
    name: 'Rohit Kumar',
    role: 'SSC CGL aspirant',
    rating: 5,
    tag: 'SSC CGL',
    text: 'The chapter checklist is gold. I ticked what I already knew and my remaining Maths plan shrank to exactly what I needed — nothing extra.',
  },
  {
    name: 'Priya Mehta',
    role: 'Career switcher → Data Analyst',
    rating: 4,
    tag: 'Data Analyst',
    text: 'The Data Analyst roadmap alone saved me weeks of research. The Sunday backlog block is genuinely genius for working professionals.',
  },
  {
    name: 'Arjun Thakur',
    role: 'B.Tech · CSE, 3rd year',
    rating: 5,
    tag: 'GitHub Analyzer',
    text: 'The GitHub analyzer told me exactly what to build next instead of random projects. My rejected-at-screening profile finally shows proof of work.',
  },
  {
    name: 'Sneha Reddy',
    role: 'Class 12 · Commerce',
    rating: 4,
    tag: 'Class 12 Commerce',
    text: 'Board prep stopped feeling scary once it became a week-by-week checklist. Even my parents can follow the printable PDF progress.',
  },
];

const ACCENTS = ['#7C6CF0', '#E0567A', '#E8A33D', '#4CAF7D', '#3E9BC4'];

function Stars({ rating }: { rating: number }) {
  return (
    <span className="fb-stars" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= rating ? 'fb-star on' : 'fb-star'} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}

function CardBody({ f, index, sample }: { f: { name: string; role: string; rating: number; text: string }; index: number; sample?: Sample }) {
  const accent = ACCENTS[index % ACCENTS.length];
  return (
    <>
      <div className="fb-card-top">
        <span className="fb-code">FB {String(index + 1).padStart(2, '0')}{f.role ? ` · ${f.role.toUpperCase().slice(0, 22)}` : ''}</span>
        <Stars rating={f.rating} />
      </div>
      <h3 className="fb-card-name" style={{ ['--tc' as string]: accent }}>{f.name}</h3>
      <p className="fb-card-text">“{f.text}”</p>
      <div className="fb-card-foot">
        <span className="fb-tag" style={{ ['--tc' as string]: accent }}>{sample?.tag ?? f.role ?? 'Learner'}</span>
        {sample && <span className="fb-sample-tag">Sample feedback</span>}
      </div>
    </>
  );
}

export function FeedbackDeck() {
  const [reals, setReals] = useState<FeedbackEntry[]>(() => (FEEDBACK_SHARED ? [] : loadFeedbacksSync()));
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [thanks, setThanks] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number>(2);

  useEffect(() => {
    let alive = true;
    loadFeedbacks().then((list) => {
      if (alive) setReals(list);
    });
    return () => {
      alive = false;
    };
  }, []);

  const samplesLeft = SAMPLES.slice(reals.length);
  const marqueeMode = reals.length >= SAMPLES.length && reals.length > 0;
  const deckEntries: { f: Sample | FeedbackEntry; sample?: Sample }[] = [
    ...samplesLeft.map((s) => ({ f: s, sample: s })),
    ...reals.map((r) => ({ f: r })),
  ];

  const submit = async () => {
    if (name.trim().length < 2) return setError('Please add your name (at least 2 characters).');
    if (!rating) return setError('Please pick a star rating.');
    if (text.trim().length < 10) return setError('Please write a little more (at least 10 characters).');
    setSaving(true);
    setError('');
    try {
      const entry: FeedbackEntry = {
        name: name.trim().slice(0, 40),
        role: role.trim().slice(0, 48),
        rating,
        text: text.trim().slice(0, 280),
        at: Date.now(),
      };
      const list = await saveFeedback(entry);
      setReals(list);
      setName('');
      setRole('');
      setRating(0);
      setText('');
      setShowForm(false);
      setThanks(true);
      window.setTimeout(() => setThanks(false), 4000);
    } catch {
      setError('Could not save right now — please try again in a moment.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="fb-section" aria-label="Learner feedback">
      <div className="fb-head">
        <p className="kicker">Loved by learners</p>
        <h2 className="fb-title">Don't take our word for it</h2>
      </div>

      <div className="fb-layout">
        <div className="fb-deck-area">
          {marqueeMode ? (
            <div className="fb-marquee">
              <div className="fb-track">
                {[0, 1].map((copy) => (
                  <div key={copy} className="fb-track-group" aria-hidden={copy === 1}>
                    {reals.map((f, i) => (
                      <article key={`${copy}-${i}`} className="fb-card fb-mcard" style={{ ['--tc' as string]: ACCENTS[i % ACCENTS.length] }}>
                        <CardBody f={f} index={i} />
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="fb-stage" onMouseLeave={() => setActiveIdx(2)}>
              {deckEntries.map((e, i) => {
                // Coverflow layout: the active card sits centre-front, the rest fan
                // around it by relative distance. Hovering/tapping any visible strip
                // brings that card to centre — every card stays reachable and the
                // handoff glides (transform transition) instead of flickering.
                const rel = i - activeIdx;
                const clamped = Math.max(-2, Math.min(2, rel));
                const x = clamped * 158;
                const y = Math.abs(clamped) * 13 - (rel === 0 ? 8 : 0);
                const r = clamped * 4.5;
                const s = (1 - Math.abs(clamped) * 0.055) * (rel === 0 ? 1.05 : 1);
                const isActive = rel === 0;
                return (
                  <article
                    key={e.sample ? `sample-${i}` : `real-${i}`}
                    className={`fb-card${isActive ? ' is-active' : ''}`}
                    style={{
                      ['--tc' as string]: ACCENTS[i % ACCENTS.length],
                      transform: `translate(-50%,-50%) translate(calc(${x}px * var(--spread,1)), calc(${y}px * var(--spread,1))) rotate(${r}deg) scale(${s})`,
                      zIndex: 20 - Math.abs(clamped),
                    }}
                    tabIndex={0}
                    aria-label={`Feedback from ${e.f.name}`}
                    onMouseEnter={() => setActiveIdx(i)}
                    onFocus={() => setActiveIdx(i)}
                    onBlur={() => setActiveIdx(2)}
                  >
                    <CardBody f={e.f} index={i} sample={e.sample} />
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <aside className="fb-cta">
          {!showForm ? (
            <>
              <p className="kicker">Your turn</p>
              <h3>Used SkillSync?</h3>
              <p>Add your feedback here and give us ratings — it appears above instantly, and helps the next learner trust their plan.</p>
              <button type="button" className="btn primary fb-cta-btn" onClick={() => { setShowForm(true); setThanks(false); }}>
                <Icon name="spark" size={15} /> Add your feedback
              </button>
              {thanks && <p className="fb-thanks">✓ Thanks! Your feedback is live above.</p>}
            </>
          ) : (
            <form
              onSubmit={(ev) => {
                ev.preventDefault();
                void submit();
              }}
            >
              <p className="kicker">Add your feedback</p>
              <label className="field-label" htmlFor="fb-name">Your name</label>
              <input
                id="fb-name"
                className="text-input fb-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Patel"
                maxLength={40}
              />
              <label className="field-label" htmlFor="fb-role">You are a… <span className="optional">optional</span></label>
              <input
                id="fb-role"
                className="text-input fb-input"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. GATE aspirant, Data Analyst hopeful"
                maxLength={48}
              />
              <span className="field-label" id="fb-rating-label">Your rating</span>
              <div className="fb-rate-row" role="radiogroup" aria-labelledby="fb-rating-label">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`fb-rate-btn${n <= rating ? ' on' : ''}`}
                    aria-label={`Rate ${n} star${n === 1 ? '' : 's'}`}
                    aria-pressed={rating === n}
                    onClick={() => setRating(n)}
                  >
                    ★
                  </button>
                ))}
              </div>
              <label className="field-label" htmlFor="fb-text">Your feedback</label>
              <textarea
                id="fb-text"
                className="text-input fb-input"
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="What helped you? Be specific…"
                maxLength={280}
              />
              {error && <p className="gh-error" style={{ marginTop: 8 }}>{error}</p>}
              <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
                <button type="submit" className="btn primary" disabled={saving}>
                  {saving ? 'Posting…' : 'Post feedback'}
                </button>
                <button type="button" className="btn ghost" onClick={() => { setShowForm(false); setError(''); }}>
                  Cancel
                </button>
              </div>
            </form>
          )}
        </aside>
      </div>
    </section>
  );
}
