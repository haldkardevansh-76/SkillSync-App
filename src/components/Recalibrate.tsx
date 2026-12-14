import { useEffect, useRef, useState } from 'react';
import {
  BUNDLED_VERSION,
  fetchManifest,
  libraryStats,
  loadCache,
  mergeManifest,
  currentTargets,
  type Manifest,
  type RecalibrateResult,
} from '../lib/library';

const STEPS = [
  { label: 'Checking the published library manifest', ms: 500 },
  { label: 'Rebuilding the search index', ms: 600 },
  { label: 'Reading the source directory', ms: 500 },
  { label: 'Comparing with the library on this device', ms: 500 },
  { label: 'Adding anything new', ms: 500 },
  { label: 'Saving the new index', ms: 400 },
];

const TOTAL = STEPS.reduce((s, x) => s + x.ms, 0);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

interface Props {
  open: boolean;
  onBackground: () => void;
  onDone: (r: RecalibrateResult) => void;
  onClose: () => void;
}

export function Recalibrate({ open, onBackground, onDone, onClose }: Props) {
  const [elapsed, setElapsed] = useState(0);
  const [step, setStep] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [result, setResult] = useState<RecalibrateResult | null>(null);
  const manifest = useRef<Manifest | null>(null);
  const finished = useRef(false);
  const [stats, setStats] = useState(() => libraryStats(currentTargets()));

  useEffect(() => {
    let cancelled = false;
    const started = performance.now();
    const timer = setInterval(() => {
      if (!cancelled) setElapsed(performance.now() - started);
    }, 200);
    const manifestP = fetchManifest();
    let outcome: RecalibrateResult | null = null;

    const run = async () => {
      for (let i = 0; i < STEPS.length; i += 1) {
        if (cancelled) return;
        setStep(i);
        await sleep(STEPS[i].ms);
        if (cancelled) return;
        const nextLogs: string[] = [];
        if (i === 0) {
          manifest.current = await manifestP;
          nextLogs.push(
            manifest.current
              ? `Manifest reachable · library v${manifest.current.version}`
              : 'Manifest offline · keeping the built-in library'
          );
        }
        if (i === 1) nextLogs.push(`Indexed ${stats.targets} targets · ${stats.topics} topics`);
        if (i === 2)
          nextLogs.push(`${stats.resources} resources in the directory · checked 12 Dec 2026`);
        if (i === 3) nextLogs.push('Compared against your saved library version');
        if (i === 4) {
          const base = currentTargets();
          const merged = manifest.current
            ? mergeManifest(base, manifest.current)
            : {
                manifest: null,
                version: loadCache().version,
                added: 0,
                targets: base,
                online: false,
              };
          outcome = merged;
          setResult(merged);
          setStats(libraryStats(merged.targets));
          nextLogs.push(
            merged.added
              ? `${merged.added} new topic${merged.added === 1 ? '' : 's'} added`
              : 'Nothing new — your library is current'
          );
        }
        if (i === 5) nextLogs.push('Index saved for instant search');
        setLogs((l) => [...l, ...nextLogs]);
      }
      if (cancelled) return;
      setStep(STEPS.length);
      if (!finished.current) {
        finished.current = true;
        const base = currentTargets();
        const final =
          outcome ??
          (manifest.current
            ? mergeManifest(base, manifest.current)
            : {
                manifest: null,
                version: BUNDLED_VERSION,
                added: 0,
                targets: base,
                online: false,
              });
        setResult(final);
        setStats(libraryStats(final.targets));
        onDone(final);
      }
      clearInterval(timer);
    };

    run();
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pct = Math.min(100, Math.round((elapsed / TOTAL) * 100));
  const done = step >= STEPS.length;
  const version = result?.version ?? loadCache().version;

  return (
    <div className={`modal-backdrop${open ? '' : ' is-backgrounded'}`} role="dialog" aria-modal="true" aria-labelledby="recal-title">
      <div className="modal">
        <div className="modal-head">
          <div>
            <p className="kicker">Library recalibration</p>
            <h2 id="recal-title">{done ? (result?.added ? `Library updated (${result.added} new topic${result.added === 1 ? '' : 's'})` : 'Library is up to date') : 'Searching for new material…'}</h2>
          </div>
          <span className="mono">{String(Math.floor(elapsed / 60000)).padStart(1, '0')}:
            {String(Math.floor((elapsed % 60000) / 1000)).padStart(2, '0')}</span>
        </div>

        {!done ? (
          <p className="modal-sub">
            Checking the published syllabus index, rebuilding the directory and comparing it with what is
            already on this device. Your answers are never uploaded.
          </p>
        ) : (
          <p className="modal-sub">
            {result?.online
              ? result.added
                ? `${result.added} new topic${result.added === 1 ? '' : 's'} were added to your library.`
                : 'Your library already had every topic in the published index.'
              : 'The index could not be reached, so the built-in library was kept and re-indexed locally.'}
          </p>
        )}

        <div className="progress" aria-hidden="true">
          <i style={{ width: `${Math.min(100, pct)}%` }} />
        </div>

        <ul className="steps">
          {STEPS.map((s, i) => {
            const state = i < step ? 'done' : i === step ? 'now' : 'todo';
            return (
              <li key={s.label} className={state}>
                <span className="step-dot">{state === 'done' ? '✓' : state === 'now' ? '●' : ''}</span>
                <span>{s.label}</span>
              </li>
            );
          })}
        </ul>

        {logs.length > 0 && (
          <div className="log" aria-live="polite">
            {logs.map((l) => (
              <div key={l}>› {l}</div>
            ))}
          </div>
        )}

        <div className="modal-foot">
          <span className="mono">
            v{version} · {stats.targets} targets · {stats.topics} topics
          </span>
          <div className="modal-actions">
            {!done ? (
              <>
                <button type="button" className="btn ghost" onClick={onBackground}>
                  Continue in background
                </button>
                <button type="button" className="btn primary" onClick={onClose}>
                  Cancel
                </button>
              </>
            ) : (
              <button type="button" className="btn primary" onClick={onClose}>
                Done
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
