import { useEffect, useState, type ReactNode } from 'react';

export interface AnalysisStep {
  label: string;
  detail?: ReactNode;
}

/**
 * Lookup-style analyzing screen (scan line, progress bar, checklist),
 * shared by GitHub Analyzer, Skill Teller, Resume Scanner and Career Matcher.
 * Calls onDone once the step timers finish.
 */
export function AnalyzingPanel({
  stepLabel,
  kicker,
  title,
  sub,
  steps,
  durations = [550, 650, 550, 450],
  onDone,
}: {
  stepLabel: string;
  kicker: string;
  title: string;
  sub: string;
  steps: AnalysisStep[];
  durations?: number[];
  onDone: () => void;
}) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers: number[] = [];
    let acc = 0;
    durations.forEach((d, i) => {
      acc += d;
      timers.push(window.setTimeout(() => setStep(i + 1), acc));
    });
    timers.push(window.setTimeout(onDone, acc + 240));
    return () => timers.forEach((t) => window.clearTimeout(t));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const total = durations.reduce((s, x) => s + x, 0);
  const elapsed = durations.slice(0, step).reduce((s, x) => s + x, 0);

  return (
    <main className="screen step-screen">
      <div className="stepbar">
        <span className="back phantom">Back</span>
        <span className="stepcount">Step 2 of 2 · {stepLabel}</span>
        <span className="step-rail" aria-hidden="true">
          <i className="on" />
          <i className="on" />
        </span>
      </div>

      <div className="panel lookup">
        <div className="scan" aria-hidden="true" />
        <p className="kicker">{kicker}</p>
        <h1 className="step-title">
          {title}
          <span className="dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </h1>
        <p className="step-sub">{sub}</p>

        <div className="progress big" aria-hidden="true">
          <i style={{ width: `${Math.min(100, Math.round((elapsed / total) * 100))}%` }} />
        </div>

        <ul className="steps" aria-live="polite">
          {steps.map((s, i) => {
            const state = i < step ? 'done' : i === step ? 'now' : 'todo';
            return (
              <li key={s.label} className={state}>
                <span className="step-dot">{state === 'done' ? '✓' : state === 'now' ? '●' : ''}</span>
                <span>
                  {s.label}
                  {s.detail}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
