import { StepBar } from './Chrome';
import { Icon } from './Icon';

const TASKS = [
  {
    id: 'github' as const,
    title: 'Analyze my GitHub',
    desc: 'Show me my current level and what to build next',
    icon: 'search',
    hint: 'Paste your username or repo URL',
  },
  {
    id: 'skillteller' as const,
    title: 'Skill Teller',
    desc: 'List what you know — get a direction',
    icon: 'spark',
    hint: '5 skills in, one path out',
  },
  {
    id: 'resumescanner' as const,
    title: 'Scan my Resume',
    desc: 'Find the most efficient next skill to learn',
    icon: 'download',
    hint: 'Upload or paste your resume',
  },
  {
    id: 'careermatcher' as const,
    title: 'Match My Career',
    desc: 'Priority skill list based on your stack',
    icon: 'arrow',
    hint: 'A few quick questions',
  },
  {
    id: 'roadmap' as const,
    title: 'Full Roadmap',
    desc: 'Age, target, syllabus, hours → dated plan',
    icon: 'clock',
    hint: 'The classic SkillSync flow',
  },
  {
    id: 'jobs' as const,
    title: 'Job Descriptions',
    desc: 'Skills, pay & how to start — every role explained',
    icon: 'book',
    hint: 'Tap a job for full details',
  },
];

export function TaskPicker({
  onPick,
  onBack,
}: {
  onPick: (task: string) => void;
  onBack: () => void;
}) {
  return (
    <main className="screen step-screen">
      <StepBar step={1} total={2} label="Choose a task" onBack={onBack} />
      <div className="panel wide">
        <p className="kicker">What do you want to do?</p>
        <h1 className="step-title">Pick your task</h1>
        <p className="step-sub">
          Each one answers a different question. Pick the one that fits where you are right now.
        </p>

        <div className="task-grid">
          {TASKS.map((t) => (
            <button
              key={t.id}
              type="button"
              className="task-card"
              onClick={() => onPick(t.id)}
            >
              <span className="task-icon">
                <Icon name={t.icon as any} size={20} />
              </span>
              <div className="task-body">
                <b>{t.title}</b>
                <span>{t.desc}</span>
                <em>{t.hint}</em>
              </div>
              <span className="task-arrow">
                <Icon name="arrow" size={16} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
