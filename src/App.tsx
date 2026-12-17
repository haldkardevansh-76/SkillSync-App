import { useEffect, useMemo, useState } from 'react';
import { Basics } from './components/Basics';
import { Checklist } from './components/Checklist';
import { Header, type CountState } from './components/Chrome';
import { Landing } from './components/Landing';
import { Lookup } from './components/Lookup';
import { Recalibrate } from './components/Recalibrate';
import { RoadmapScreen } from './components/Roadmap';
import { PrintDoc } from './components/PrintDoc';
import { ResourcesModal } from './components/ResourcesModal';
import { TargetPicker } from './components/TargetPicker';
import { TaskPicker } from './components/TaskPicker';
import { GitHubAnalyzer } from './components/GitHubAnalyzer';
import { SkillTeller } from './components/SkillTeller';
import { ResumeScanner } from './components/ResumeScanner';
import { CareerMatcher } from './components/CareerMatcher';
import { JobDescriptions } from './components/JobDescriptions';
import { bumpCount, readCount } from './lib/counter';
import { buildIndex, currentTargets, libraryStats, loadCache, type RecalibrateResult } from './lib/library';
import { buildPlan } from './lib/plan';
import {
  clearAll,
  emptyProfile,
  loadPlan,
  loadProfile,
  loadStep,
  savePlan,
  saveProfile,
  saveStep,
} from './lib/storage';
import type { Kind, Plan, Profile, Target } from './lib/types';

type Step = 'landing' | 'task' | 'basics' | 'target' | 'lookup' | 'checklist' | 'roadmap'
  | 'github' | 'skillteller' | 'resumescanner' | 'careermatcher' | 'jobs' | 'notfound';

const STEP_PATH: Record<Step, string> = {
  landing: '/',
  task: '/start',
  basics: '/roadmap/basics',
  target: '/roadmap/target',
  lookup: '/roadmap/lookup',
  checklist: '/roadmap/checklist',
  roadmap: '/roadmap/plan',
  github: '/github',
  skillteller: '/skill-teller',
  resumescanner: '/resume',
  careermatcher: '/career-match',
  jobs: '/jobs',
  notfound: '/404',
};

const PATH_STEP: Record<string, Step> = Object.fromEntries(
  Object.entries(STEP_PATH).map(([k, v]) => [v, k as Step])
);

const isStep = (s: unknown): s is Step =>
  s === 'landing' || s === 'task' || s === 'basics' || s === 'target' || s === 'lookup'
  || s === 'checklist' || s === 'roadmap' || s === 'github' || s === 'skillteller'
  || s === 'resumescanner' || s === 'careermatcher' || s === 'jobs' || s === 'notfound';

function stepFromLocation(): Step {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const mapped = PATH_STEP[path];
  if (mapped) return mapped;
  // restore last step only for root legacy visits
  return 'notfound';
}

const STEP_TITLE: Record<Step, string> = {
  landing: 'SkillSync',
  task: 'Choose a task · SkillSync',
  basics: 'Your basics · SkillSync',
  target: 'Choose a target · SkillSync',
  lookup: 'Building your plan · SkillSync',
  checklist: 'Your syllabus · SkillSync',
  roadmap: 'Your roadmap · SkillSync',
  github: 'GitHub Analyzer · SkillSync',
  skillteller: 'Skill Teller · SkillSync',
  resumescanner: 'Resume Scanner · SkillSync',
  careermatcher: 'Career Matcher · SkillSync',
  jobs: 'Job Descriptions · SkillSync',
  notfound: 'Page not found · SkillSync',
};



export default function App() {
  const [profile, setProfile] = useState<Profile>(() => loadProfile() ?? emptyProfile());
  const [step, setStepState] = useState<Step>(() => {
    const fromPath = stepFromLocation();
    if (fromPath !== 'notfound') {
      if (fromPath === 'roadmap' && !loadPlan()) return 'landing';
      if ((fromPath === 'lookup' || fromPath === 'checklist') && !(loadProfile()?.targetId ?? '')) return 'landing';
      return fromPath;
    }
    // Unknown path => 404
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    if (path !== '/') return 'notfound';
    const saved = loadStep();
    if (!isStep(saved) || saved === 'notfound') return 'landing';
    if (saved === 'roadmap' && !loadPlan()) return 'landing';
    if ((saved === 'lookup' || saved === 'checklist') && !(loadProfile()?.targetId ?? '')) return 'landing';
    return saved;
  });
  const [plan, setPlan] = useState<Plan | null>(() => loadPlan());
  const setStep = (next: Step, nav: 'push' | 'replace' = 'push') => {
    setStepState(next);
    const url = STEP_PATH[next] || '/';
    if (nav === 'replace') window.history.replaceState({ step: next }, '', url);
    else window.history.pushState({ step: next }, '', url);
  };
  const [targets, setTargets] = useState<Target[]>(() => currentTargets());
  const [version, setVersion] = useState(() => loadCache().version);
  const [count, setCount] = useState<CountState | null>(null);
  const [recal, setRecal] = useState({ running: false, open: false });
  const [toast, setToast] = useState<string | null>(null);
  const [resOpen, setResOpen] = useState(false);
  const [roadmapTab, setRoadmapTab] = useState<'roadmap' | 'resources' | 'weekly'>('roadmap');
  const [justGenerated, setJustGenerated] = useState(false);
  const [pickerKind, setPickerKind] = useState<Kind | 'all'>('all');
  const [pickerNonce, setPickerNonce] = useState(0);
  const openTargetPicker = (kind: Kind | 'all' = 'all') => {
    setPickerKind(kind);
    setPickerNonce((n) => n + 1);
    setStep('target');
  };
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    document.documentElement.classList.contains('theme-dark') ? 'dark' : 'light',
  );
  const toggleTheme = () => {
    setTheme((cur) => {
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('theme-dark', next === 'dark');
      localStorage.setItem('ss-theme', next);
      return next;
    });
  };

  const index = useMemo(() => buildIndex(targets), [targets]);
  const stats = useMemo(() => libraryStats(targets), [targets]);
  const target = targets.find((t) => t.id === profile.targetId) ?? null;

  useEffect(() => {
    let alive = true;
    readCount().then((c) => {
      if (alive) setCount(c);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  useEffect(() => {
    // normalize URL on first load
    const url = STEP_PATH[step] || '/';
    window.history.replaceState({ step }, '', url);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    saveStep(step);
    document.title = STEP_TITLE[step] || 'SkillSync';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [step]);

  useEffect(() => {
    const onPop = () => {
      const next = stepFromLocation();
      if (next === 'notfound') {
        const path = window.location.pathname.replace(/\/+$/, '') || '/';
        if (path !== '/') { setStepState('notfound'); return; }
        setStepState('landing');
        return;
      }
      // guard invalid deep links
      if (next === 'roadmap' && !loadPlan()) { setStepState('landing'); window.history.replaceState({ step: 'landing' }, '', '/'); return; }
      if ((next === 'lookup' || next === 'checklist') && !(loadProfile()?.targetId ?? '')) { setStepState('landing'); window.history.replaceState({ step: 'landing' }, '', '/'); return; }
      setStepState(next);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if ((step === 'lookup' || step === 'checklist') && !target) setStep('landing');
    if (step === 'roadmap' && !plan) setStep('landing');
  }, [step, target, plan]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 4800);
    return () => window.clearTimeout(t);
  }, [toast]);

  const patch = (p: Partial<Profile>) => setProfile((old) => ({ ...old, ...p }));

  const generate = () => {
    if (!target) return;
    const next = buildPlan(target, profile);
    setPlan(next);
    savePlan(next);
    setJustGenerated(true);
    setStep('roadmap');
    bumpCount().then(setCount).catch(() => undefined);
  };

  const onRecalDone = (r: RecalibrateResult) => {
    setTargets(r.targets);
    setVersion(r.version);
    setToast(
      r.online
        ? r.added
          ? `Library updated — ${r.added} new topic${r.added === 1 ? '' : 's'} added`
          : 'Library is already current'
        : 'Offline — the built-in library was re-indexed'
    );
    // If the run was backgrounded, close it and re-enable the header. When the
    // modal is still on screen, keep it open so the person can read the result.
    setRecal((cur) => (cur.open ? cur : { running: false, open: false }));
  };

  const download = () => {
    if (!plan) return;
    const payload = {
      app: 'SkillSync',
      version,
      generatedAt: plan.generatedAt,
      profile: plan.profile,
      target: {
        id: plan.target.id,
        name: plan.target.name,
        kind: plan.target.kind,
        subtitle: plan.target.subtitle,
      },
      readiness: plan.readiness,
      band: plan.band,
      weeklyHours: plan.weeklyHours,
      weeks: plan.weeks,
      plan: plan.order.map((c) => ({
        topic: c.topic.name,
        phase: c.topic.phase,
        status: c.level ?? 'not-started',
        hoursLeft: c.remainingHours,
        why: c.topic.why,
        resource: c.topic.res?.url ?? null,
      })),
      opportunities: plan.target.opps,
      notes: plan.notes,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skillsync-${plan.target.id}-${plan.generatedAt.slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setToast('Roadmap JSON downloaded');
  };

  const copy = async () => {
    if (!plan) return;
    const lines = [
      `SkillSync — ${plan.target.name}`,
      `${plan.band} · ${plan.readiness}% ready · ${plan.weeks.length} weeks · ${plan.weeklyHours}h/week`,
      plan.startHere ? `Start here: ${plan.startHere.topic.name}` : 'Every topic covered — revision only',
      '',
      'Next topics:',
      ...plan.order.slice(0, 6).map((c) => `- ${c.topic.name} (${c.remainingHours}h)`),
      '',
      `Generated ${new Date(plan.generatedAt).toLocaleDateString('en-IN')} with SkillSync`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setToast('Summary copied — paste it anywhere');
    } catch {
      setToast('Could not access the clipboard on this device');
    }
  };

  const reset = () => {
    if (!window.confirm('Delete your answers and saved roadmap from this browser? This cannot be undone.')) return;
    clearAll();
    setProfile(emptyProfile());
    setPlan(null);
    setRoadmapTab('roadmap');
    setStep('landing');
    setCount((c) => (c ? { ...c, value: c.remote ? c.value : 0 } : c));
    setToast('Your data was deleted from this browser.');
  };

  return (
    <div className="app">
      <Header
        count={count}
        minimal={step === 'roadmap'}
        recalibrating={recal.running}
        onHome={() => setStep('landing')}
        onRecalibrate={() => setRecal({ running: true, open: true })}
        onResources={() => setResOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {step === 'landing' && (
        <Landing
          count={count}
          stats={stats}
          version={version}
          hasPlan={Boolean(plan)}
          onStart={() => setStep('task')}
          onResume={() => setStep('roadmap')}
          onCoverTarget={(id, chipKind) => {
            if (id) {
              patch({ targetId: id, known: {} });
              setStep('lookup');
            } else {
              // grouped chip: clear any stale selection from an earlier session,
              // then open the picker pre-filtered to that group
              patch({ targetId: '', known: {} });
              openTargetPicker(chipKind ?? 'all');
            }
          }}
        />
      )}

      {step === 'task' && (
        <TaskPicker
          onPick={(task) => {
            if (task === 'roadmap') setStep('basics');
            else setStep(task as Step);
          }}
          onBack={() => setStep('landing')}
        />
      )}

      {step === 'basics' && (
        <Basics
          profile={profile}
          onChange={patch}
          onNext={() => openTargetPicker('all')}
          onBack={() => setStep('task')}
        />
      )}

      {step === 'target' && (
        <TargetPicker
          key={pickerNonce}
          targets={targets}
          index={index}
          profile={profile}
          initialKind={pickerKind}
          onPick={(id) => patch({ targetId: profile.targetId === id ? '' : id, known: {} })}
          onContinue={() => setStep('lookup')}
          onBack={() => setStep('basics')}
        />
      )}

      {step === 'lookup' && target && (
        <Lookup target={target} version={version} onDone={() => setStep('checklist')} />
      )}

      {step === 'checklist' && target && (
        <Checklist
          key={target.id}
          target={target}
          profile={profile}
          onChange={patch}
          onSubmit={generate}
          onBack={() => openTargetPicker('all')}
        />
      )}

      {step === 'roadmap' && plan && (
        <RoadmapScreen
          plan={plan}
          count={count}
          version={version}
          celebrate={justGenerated}
          onRestart={() => {
            patch({ targetId: '', known: {} });
            setJustGenerated(false);
            setStep('task');
          }}
          onPrint={() => window.print()}
          onDownload={download}
          onCopy={copy}
          roadmapTab={roadmapTab}
          onRoadmapTabChange={setRoadmapTab}
        />
      )}

      {step === 'github' && (
        <GitHubAnalyzer onBack={() => setStep('task')} />
      )}

      {step === 'skillteller' && (
        <SkillTeller onBack={() => setStep('task')} />
      )}

      {step === 'resumescanner' && (
        <ResumeScanner onBack={() => setStep('task')} />
      )}

      {step === 'careermatcher' && (
        <CareerMatcher
          onBack={() => setStep('task')}
          onOpenTarget={(id) => {
            patch({ targetId: id, known: {} });
            setStep('lookup');
          }}
        />
      )}

      {step === 'jobs' && (
        <JobDescriptions
          onBack={() => setStep('task')}
          onOpenTarget={(id) => {
            patch({ targetId: id, known: {} });
            setStep('lookup');
          }}
        />
      )}

      {step === 'notfound' && (
        <main className="screen" style={{ paddingTop: 48 }}>
          <div className="panel" style={{ maxWidth: 720, margin: '0 auto' }}>
            <p className="kicker">404</p>
            <h1 className="step-title">This page doesn’t exist.</h1>
            <p className="step-sub">The link may be wrong, or the page moved. You can go back to SkillSync home.</p>
            <div style={{ marginTop: 18 }}>
              <button type="button" className="btn primary" onClick={() => setStep('landing')}>Go to home</button>
            </div>
          </div>
        </main>
      )}

      {step !== 'landing' && step !== 'roadmap' && step !== 'task' && step !== 'notfound' && (
        <footer className="site-foot">
          <span>Saved on this device. GitHub analysis queries GitHub’s public API; an anonymous counter tracks roadmaps started.</span>
          <button type="button" className="linkish" onClick={() => setStep('task')}>
            Pick a different task
          </button>
        </footer>
      )}

      {step === 'task' && (
        <footer className="site-foot">
          <span>Saved on this device. GitHub analysis queries GitHub’s public API; an anonymous counter tracks roadmaps started.</span>
        </footer>
      )}

      {step === 'landing' && (
        <footer className="site-foot">
          <span>Built for Inceptrix 3.0 · answers stay in this browser</span>
          <button type="button" className="linkish" onClick={reset}>
            Delete my data
          </button>
        </footer>
      )}

      {plan && <PrintDoc plan={plan} version={version} count={count} />}

      {recal.running && (
        <Recalibrate
          open={recal.open}
          onBackground={() => setRecal((r) => ({ ...r, open: false }))}
          onDone={onRecalDone}
          onClose={() => setRecal({ running: false, open: false })}
        />
      )}

      {resOpen && (
        <ResourcesModal onClose={() => setResOpen(false)} targetId={profile.targetId || undefined} />
      )}

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
