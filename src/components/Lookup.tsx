import { useEffect, useState } from 'react';
import type { Target } from '../lib/types';

const DURATIONS = [650, 800, 750, 650];

export function Lookup({
  target,
  version,
  onDone,
}: {
  target: Target;
  version: string;
  onDone: () => void;
}) {
  const [step, setStep] = useState(0);
  const resources = target.topics.filter((t) => t.res).length + target.opps.length;

  useEffect(() => {
    const timers: number[] = [];
    let acc = 0;
    DURATIONS.forEach((d, i) => {
      acc += d;
      timers.push(window.setTimeout(() => setStep(i + 1), acc));
    });
    timers.push(window.setTimeout(onDone, acc + 260));
    return () => timers.forEach((t) => window.clearTimeout(t));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const total = DURATIONS.reduce((s, x) => s + x, 0);
  const elapsed = DURATIONS.slice(0, step).reduce((s, x) => s + x, 0);

  const steps = [
    `Reading the ${target.name} skill map`,
    `Pulling the topic checklist (${target.topics.length} topics)`,
    `Matching free resources (${resources} links)`,
    'Checking when the sources were last verified',
  ];

  return (
    <main className="screen step-screen">
      <div className="stepbar">
        <span className="back phantom">Back</span>
        <span className="stepcount">Step 3 of 4 · Building your file</span>
        <span className="step-rail" aria-hidden="true">
          <i className="on" />
          <i className="on" />
          <i className="on" />
          <i />
        </span>
      </div>

      <div className="panel lookup">
        <div className="scan" aria-hidden="true" />
        <p className="kicker">Looking up</p>
        <h1 className="step-title">
          {target.name}
          <span className="dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </h1>
        <p className="step-sub">
          {target.subtitle} · {target.topics.length} topics · {resources} linked resources
        </p>

        <div className="progress big" aria-hidden="true">
          <i style={{ width: `${Math.min(100, Math.round((elapsed / total) * 100))}%` }} />
        </div>

        <ul className="steps" aria-live="polite">
          {steps.map((s, i) => {
            const state = i < step ? 'done' : i === step ? 'now' : 'todo';
            return (
              <li key={s} className={state}>
                <span className="step-dot">{state === 'done' ? '✓' : state === 'now' ? '●' : ''}</span>
                <span>{s}</span>
              </li>
            );
          })}
        </ul>

        <div className="lookup-foot">
          <span className="mono">library v{version}</span>
          <span className="mono">sources checked 12 Dec 2026</span>
        </div>
      </div>
    </main>
  );
}
