import { Icon } from './Icon';

export function StepBar({
  step,
  total,
  label,
  onBack,
}: {
  step: number;
  total: number;
  label: string;
  onBack: () => void;
}) {
  return (
    <div className="stepbar">
      <button type="button" className="back" onClick={onBack}>
        <Icon name="back" size={15} /> Back
      </button>
      <span className="stepcount">
        Step {step} of {total} · {label}
      </span>
      <span className="step-rail" aria-label={`Progress: step ${step} of ${total}`}>
        {Array.from({ length: total }, (_, i) => (
          <i key={i} className={i < step ? 'on' : ''} />
        ))}
      </span>
    </div>
  );
}

export interface CountState {
  value: number;
  remote: boolean;
}

export interface ResourcesState {
  open: boolean;
  mode: 'free' | 'paid' | 'all'; // which tab is open
}

const fmt = (n: number) => new Intl.NumberFormat('en-IN').format(n);

export function CounterPill({ count }: { count: CountState | null }) {
  const label = count
    ? (count.remote
      ? (count.value === 1 ? 'person started upskilling' : 'people started upskilling')
      : 'sessions on this device')
    : 'loading…';
  const short = count
    ? (count.remote ? (count.value === 1 ? 'person' : 'people') : 'device')
    : '…';
  return (
    <div className="counter-pill" title={count?.remote ? 'Shared counter' : 'Counted on this device'}>
      <span className="live-dot" aria-hidden="true" />
      <b>{count ? fmt(count.value) : '…'}</b>
      <span className="cp-long">{label}</span>
      <span className="cp-short">{short}</span>
    </div>
  );
}

export function Header({
  count,
  onHome,
  onRecalibrate,
  onResources,
  recalibrating,
  minimal = false,
  theme = 'light',
  onToggleTheme,
}: {
  count: CountState | null;
  onHome: () => void;
  onRecalibrate: () => void;
  onResources: () => void;
  recalibrating: boolean;
  minimal?: boolean;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
}) {
  return (
    <header className={`site-head${minimal ? ' minimal' : ''}`}>
      <button type="button" className="wordmark" onClick={onHome} aria-label="SkillSync home">
        <b>Skill</b><span>Sync</span><i>.</i>
      </button>
      <div className="head-right">
        {!minimal && <CounterPill count={count} />}
        {onToggleTheme && (
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={15} />
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        )}
        <button
          type="button"
          className={`recal${recalibrating ? ' busy' : ''}`}
          onClick={onRecalibrate}
          disabled={recalibrating}
          aria-label={recalibrating ? 'Recalibrating the library' : 'Recalibrate the library'}
          title={recalibrating ? 'Recalibrating…' : 'Recalibrate the library'}
        >
          <Icon name="rotate" size={15} />
          <span>{recalibrating ? 'Recalibrating…' : 'Recalibrate'}</span>
        </button>
        <button
          type="button"
          className={`res${recalibrating ? ' busy' : ''}`}
          onClick={onResources}
          disabled={recalibrating}
          aria-label="Open resources"
          title="Open resources"
        >
          <Icon name="book" size={15} />
          <span>{recalibrating ? 'Recalibrating…' : 'Resources'}</span>
        </button>
      </div>
    </header>
  );
}
