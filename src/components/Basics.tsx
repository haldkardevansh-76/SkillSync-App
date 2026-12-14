import { STAGES } from '../data/catalogue';
import type { Profile } from '../lib/types';
import { StepBar } from './Chrome';
import { Icon } from './Icon';

const detailPlaceholder = (stage: string) => {
  if (stage.startsWith('school-8')) return 'Class 9 · CBSE';
  if (stage.startsWith('school-11')) return 'Class 12 · Science · CBSE';
  if (stage === 'college') return 'B.Tech · CSE · 3rd year';
  if (stage === 'diploma') return 'Diploma · mechanical · 2nd year';
  if (stage === 'pg') return 'M.Tech · CSE · 1st year';
  if (stage === 'working') return '2 years · support analyst';
  return 'A few words is enough';
};

export function Basics({
  profile,
  onChange,
  onNext,
  onBack,
}: {
  profile: Profile;
  onChange: (patch: Partial<Profile>) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const age = profile.age;
  const ageOk = typeof age === 'number' && Number.isInteger(age) && age >= 8 && age <= 70;
  const ready = ageOk && profile.stage !== '';
  const stageAgeWarn =
    ageOk && typeof age === 'number' && (
      (profile.stage === 'working' && age < 16) ||
      (profile.stage === 'pg' && age < 18) ||
      (profile.stage.startsWith('school-8') && age > 20)
    );

  return (
    <main className="screen step-screen">
      <StepBar step={1} total={4} label="About you" onBack={onBack} />
      <div className="panel">
        <p className="kicker">First, the basics</p>
        <h1 className="step-title">Where are you right now?</h1>
        <p className="step-sub">
          Two answers. Age is used for exam eligibility only, and nothing here leaves your browser.
        </p>

        <div className="field-block">
          <label className="field-label" htmlFor="age">
            How old are you?
          </label>
          <div className={`big-input${age !== '' && !ageOk ? ' invalid' : ''}`}>
            <input
              id="age"
              type="number"
              inputMode="numeric"
              min={8}
              max={70}
              placeholder="21"
              value={age === '' ? '' : age}
              onChange={(e) => {
                const v = e.target.value;
                if (v === '') return onChange({ age: '' });
                const n = Number(v);
                if (Number.isFinite(n)) onChange({ age: Math.trunc(n) });
              }}
              aria-describedby="age-help"
            />
            <span>years</span>
          </div>
          <p id="age-help" className={`help${age !== '' && !ageOk ? ' error' : ''}`} aria-live="polite">
            {age === ''
              ? 'Required. Enter a whole number age (8–70).'
              : !ageOk
              ? 'Please enter a whole-number age between 8 and 70.'
              : stageAgeWarn
              ? 'Age and stage look unusual — please double-check.'
              : 'Age looks good. Exam age limits are checked later on the roadmap.'}
          </p>
        </div>

        <div className="field-block">
          <span className="field-label">What are you studying?</span>
          <div className="chip-grid">
            {STAGES.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`chip${profile.stage === s.id ? ' on' : ''}`}
                onClick={() => onChange({ stage: s.id })}
                aria-pressed={profile.stage === s.id}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field-block">
          <label className="field-label" htmlFor="detail">
            Year, branch or class <span className="optional">optional</span>
          </label>
          <input
            id="detail"
            className="text-input"
            type="text"
            maxLength={80}
            placeholder={detailPlaceholder(profile.stage)}
            value={profile.stageDetail}
            onChange={(e) => onChange({ stageDetail: e.target.value })}
          />
        </div>

        <div className="panel-foot">
          <span className="tiny">You can change any answer later.</span>
          <button type="button" className="btn primary" disabled={!ready} onClick={onNext}>
            Continue <Icon name="arrow" size={17} />
          </button>
        </div>
      </div>
    </main>
  );
}
