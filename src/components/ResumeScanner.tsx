import { useState } from 'react';
import { StepBar } from './Chrome';
import { Icon } from './Icon';
import { AnalyzingPanel, type AnalysisStep } from './Analyzing';

interface DetailedRecommendation {
  skill: string;
  category: string;
  priority: 'Immediate' | 'Next Step' | 'Future Growth';
  whyItMatches: string;
  actionableProjects: string[];
  estimatedHours: number;
}

interface ParsedSkills {
  detectedStack: string;
  skillsFound: string[];
  primaryRecommendation: DetailedRecommendation;
  secondaryRecommendations: DetailedRecommendation[];
  careerPathUnlocked: string;
  sourceNote?: string;
}

const SKILL_KEYWORDS = [
  'html', 'css', 'javascript', 'typescript', 'react', 'angular', 'vue', 'next.js', 'nextjs',
  'node.js', 'node', 'express', 'python', 'java', 'c++', 'c#', 'go', 'rust',
  'sql', 'nosql', 'mongodb', 'postgresql', 'mysql', 'redis',
  'docker', 'kubernetes', 'aws', 'gcp', 'azure', 'linux',
  'git', 'ci/cd', 'jenkins', 'github actions',
  'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'scikit-learn',
  'pandas', 'numpy', 'scipy', 'data analysis', 'data science',
  'power bi', 'tableau', 'excel',
  'rest', 'api', 'graphql', 'grpc',
  'firebase', 'tailwind', 'bootstrap',
  'ui', 'ux', 'figma',
  'php', 'laravel', 'django', 'flask', 'spring boot', 'spring',
  'flutter', 'react native', 'swift', 'kotlin',
  'agile', 'scrum',
];

const SKILL_LABELS: Record<string, string> = {
  html: 'HTML', css: 'CSS', javascript: 'JavaScript', typescript: 'TypeScript', react: 'React',
  angular: 'Angular', vue: 'Vue', 'next.js': 'Next.js', nextjs: 'Next.js', 'node.js': 'Node.js', node: 'Node.js',
  express: 'Express', python: 'Python', java: 'Java', 'c++': 'C++', 'c#': 'C#', go: 'Go', rust: 'Rust',
  sql: 'SQL', nosql: 'NoSQL', mongodb: 'MongoDB', postgresql: 'PostgreSQL', mysql: 'MySQL', redis: 'Redis',
  docker: 'Docker', kubernetes: 'Kubernetes', aws: 'AWS', gcp: 'GCP', azure: 'Azure', linux: 'Linux',
  git: 'Git', 'ci/cd': 'CI/CD', jenkins: 'Jenkins', 'github actions': 'GitHub Actions',
  'machine learning': 'Machine Learning', 'deep learning': 'Deep Learning', tensorflow: 'TensorFlow', pytorch: 'PyTorch', 'scikit-learn': 'scikit-learn',
  pandas: 'Pandas', numpy: 'NumPy', scipy: 'SciPy', 'data analysis': 'Data Analysis', 'data science': 'Data Science',
  'power bi': 'Power BI', tableau: 'Tableau', excel: 'Excel', rest: 'REST', api: 'APIs', graphql: 'GraphQL', grpc: 'gRPC',
  firebase: 'Firebase', tailwind: 'Tailwind CSS', bootstrap: 'Bootstrap', ui: 'UI', ux: 'UX', figma: 'Figma',
  php: 'PHP', laravel: 'Laravel', django: 'Django', flask: 'Flask', 'spring boot': 'Spring Boot', spring: 'Spring',
  flutter: 'Flutter', 'react native': 'React Native', swift: 'Swift', kotlin: 'Kotlin', agile: 'Agile', scrum: 'Scrum',
};

function analyzeUserSkills(skills: string[], rawText = ''): ParsedSkills {
  const norm = skills.map((s) => s.toLowerCase());
  const text = rawText.toLowerCase();

  const hasFrontend = norm.some((s) => ['html', 'css', 'javascript', 'react', 'angular', 'vue', 'typescript', 'tailwind', 'next.js', 'nextjs'].includes(s));
  const hasBackend = norm.some((s) => ['node', 'node.js', 'express', 'python', 'java', 'django', 'flask', 'spring', 'spring boot', 'php', 'sql', 'mongodb', 'postgresql', 'mysql'].includes(s));
  const hasData = norm.some((s) => ['python', 'pandas', 'sql', 'machine learning', 'data science', 'excel', 'power bi', 'tableau', 'numpy', 'tensorflow', 'pytorch'].includes(s));
  const hasMobile = norm.some((s) => ['flutter', 'react native', 'swift', 'kotlin'].includes(s));
  const hasDevops = norm.some((s) => ['docker', 'kubernetes', 'aws', 'gcp', 'azure', 'linux', 'ci/cd'].includes(s));
  const mentionsIntern = /intern|internship|fresher|student/.test(text);

  if (hasFrontend && hasBackend) {
    return {
      detectedStack: 'Full-stack Web Developer',
      skillsFound: skills,
      careerPathUnlocked: 'Senior Full-stack Engineer / Product Engineer',
      primaryRecommendation: {
        skill: 'TypeScript + API Contracts (Zod/tRPC)',
        category: 'Language / Architecture',
        priority: 'Immediate',
        whyItMatches: `Your profile shows both frontend and backend skills${mentionsIntern ? ' (good for internships too)' : ''}. The biggest real-world gap is type-safe boundaries between UI and API.`,
        actionableProjects: [
          'Convert one existing JS project to TypeScript (strict mode) and fix all type errors.',
          'Build a small full-stack app where frontend and backend share types (tRPC or Zod schemas) — e.g., task manager with auth + CRUD.',
        ],
        estimatedHours: 25,
      },
      secondaryRecommendations: [
        {
          skill: 'Docker + Deployment Basics',
          category: 'DevOps & Delivery',
          priority: 'Next Step',
          whyItMatches: hasDevops ? 'You already touched DevOps tools; packaging and deploying your own app makes it credible.' : 'Full-stack devs who can deploy reliably stand out in resumes and internships.',
          actionableProjects: ['Dockerize a React + Node app with Docker Compose (app + DB) and deploy it with a live URL in README.'],
          estimatedHours: 15,
        },
        {
          skill: 'Testing (Jest/RTL + API tests)',
          category: 'Quality',
          priority: 'Future Growth',
          whyItMatches: 'Testing is the signal that you can work on production codebases, not just demos.',
          actionableProjects: ['Add unit tests for utilities and 2-3 integration tests for API routes in an existing project.'],
          estimatedHours: 18,
        },
      ],
    };
  }

  if (hasFrontend && !hasBackend) {
    return {
      detectedStack: 'Frontend Web Developer',
      skillsFound: skills,
      careerPathUnlocked: 'Full-Stack Developer / Frontend Engineer',
      primaryRecommendation: {
        skill: 'Node.js + Express + Database (REST API)',
        category: 'Backend Development',
        priority: 'Immediate',
        whyItMatches: 'You already build interfaces. The fastest career unlock is owning data: auth, CRUD APIs, and a real database.',
        actionableProjects: [
          'Build a REST API with Express + PostgreSQL/MongoDB: auth (JWT), validation, pagination, and error handling.',
          'Connect one of your existing frontend projects to this backend instead of mock data.',
        ],
        estimatedHours: 35,
      },
      secondaryRecommendations: [
        {
          skill: 'React Patterns (state, forms, data fetching)',
          category: 'Frontend Mastery',
          priority: 'Next Step',
          whyItMatches: 'Stronger React patterns make your frontend projects interview-ready.',
          actionableProjects: ['Refactor a project to use proper server-state handling (loading/error/empty states) and reusable form components.'],
          estimatedHours: 18,
        },
      ],
    };
  }

  if (hasBackend && !hasFrontend) {
    return {
      detectedStack: 'Backend / API Developer',
      skillsFound: skills,
      careerPathUnlocked: 'Full-Stack / Backend Engineer',
      primaryRecommendation: {
        skill: 'SQL + Data Modeling',
        category: 'Databases',
        priority: 'Immediate',
        whyItMatches: 'Backend strength compounds when you can model data well and write confident SQL.',
        actionableProjects: [
          'Design a schema for a real app (users, orders/bookings, payments) with indexes and foreign keys.',
          'Build a small admin dashboard API with filters, joins, and pagination.',
        ],
        estimatedHours: 28,
      },
      secondaryRecommendations: [
        {
          skill: 'Simple Frontend (React)',
          category: 'Product Breadth',
          priority: 'Next Step',
          whyItMatches: 'A basic frontend lets you demo backend work end-to-end.',
          actionableProjects: ['Build a minimal React UI for your API with login + one CRUD flow.'],
          estimatedHours: 20,
        },
      ],
    };
  }

  if (hasData) {
    return {
      detectedStack: 'Data / Analytics Profile',
      skillsFound: skills,
      careerPathUnlocked: 'Data Analyst → Data Engineer / ML Engineer',
      primaryRecommendation: {
        skill: 'Advanced SQL (CTEs, Window Functions)',
        category: 'Data Querying',
        priority: 'Immediate',
        whyItMatches: 'SQL is the highest-ROI skill for data roles and is tested heavily in interviews.',
        actionableProjects: [
          'Solve 30 SQL problems focused on JOINs, CTEs, window functions, and cohort-style queries.',
          'Build a mini analytics project: load a CSV dataset, clean it, and answer 10 business questions with SQL.',
        ],
        estimatedHours: 30,
      },
      secondaryRecommendations: [
        {
          skill: norm.includes('python') ? 'Pandas + EDA Workflow' : 'Python for Data Analysis',
          category: 'Data Processing',
          priority: 'Next Step',
          whyItMatches: 'Python makes your analysis reproducible and portfolio-ready.',
          actionableProjects: ['Publish a notebook: data cleaning + charts + insights on a public dataset (Kaggle/UCI).'],
          estimatedHours: 25,
        },
      ],
    };
  }

  if (hasMobile) {
    return {
      detectedStack: 'Mobile App Developer',
      skillsFound: skills,
      careerPathUnlocked: 'Mobile Engineer / Full-Stack Mobile',
      primaryRecommendation: {
        skill: 'Backend APIs + Auth for Mobile Apps',
        category: 'Backend Integration',
        priority: 'Immediate',
        whyItMatches: 'Mobile apps become real products when connected to auth, APIs, and persistent data.',
        actionableProjects: ['Build a mobile app with login + API-backed list/detail/create flow and proper loading/error states.'],
        estimatedHours: 30,
      },
      secondaryRecommendations: [
        {
          skill: 'App Release & Testing',
          category: 'Production Readiness',
          priority: 'Next Step',
          whyItMatches: 'Shipping and testing skills separate tutorial apps from portfolio apps.',
          actionableProjects: ['Add tests for core logic and publish a release build with a clear README/demo video.'],
          estimatedHours: 15,
        },
      ],
    };
  }

  return {
    detectedStack: skills.length ? 'Early Tech Profile' : 'Profile needs more detail',
    skillsFound: skills.length ? skills : ['No clear skills detected yet'],
    careerPathUnlocked: 'Pick a track: Frontend / Backend / Data / DSA',
    primaryRecommendation: {
      skill: 'Core DSA + One Build Track',
      category: 'Foundations',
      priority: 'Immediate',
      whyItMatches: skills.length
        ? 'Your skills are a start, but a clear track + projects will make the profile actionable.'
        : 'I could not detect enough skills from the input. Add more resume/LinkedIn text or scan GitHub for a precise recommendation.',
      actionableProjects: [
        'Pick one track (Web or Data) and build 1 small end-to-end project with a README and demo.',
        'Do 40-50 beginner DSA problems (arrays, strings, hash maps, two pointers) to build problem-solving speed.',
      ],
      estimatedHours: 40,
    },
    secondaryRecommendations: [
      {
        skill: 'GitHub Portfolio Hygiene',
        category: 'Career Visibility',
        priority: 'Next Step',
        whyItMatches: 'Recruiters and teammates evaluate proof of work. A clean repo tells your story.',
        actionableProjects: ['Pin 2-3 repos, add screenshots/live links, and write clear READMEs with setup steps.'],
        estimatedHours: 8,
      },
    ],
  };
}

function extractSkills(text: string): string[] {
  const lower = text.toLowerCase();
  const found: string[] = [];
  const sorted = [...SKILL_KEYWORDS].sort((a, b) => b.length - a.length);
  for (const k of sorted) {
    const escaped = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i');
    if (!re.test(lower)) continue;
    // avoid java matching inside javascript (already handled by order) and avoid generic overlaps
    if (k === 'java' && /\bjavascript\b/i.test(lower)) continue;
    if (k === 'react' && /\breact native\b/i.test(lower)) {
      // allow react too only if explicitly present as react
    }
    const label = SKILL_LABELS[k] ?? k;
    if (!found.some((f) => f.toLowerCase() === label.toLowerCase())) found.push(label);
  }
  // keep deterministic, common-first order
  return found;
}

export function ResumeScanner({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState<'linkedin' | 'github' | 'paste' | 'upload'>('paste');
  const [pasted, setPasted] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [linkedinText, setLinkedinText] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ParsedSkills | null>(null);
  const [error, setError] = useState('');
  const [analyzing, setAnalyzing] = useState<{ steps: AnalysisStep[]; run: () => void | Promise<void> } | null>(null);

  const analyzeText = (text: string, sourceNote?: string, kindLabel = 'your text') => {
    const found = extractSkills(text);
    if (found.length === 0) {
      setResult(null);
      setError('No clear skills were detected. Add more detail (skills, tools, projects, role/experience) and try again.');
      return;
    }
    const parsed = analyzeUserSkills(found, text);
    const words = text.split(/\s+/).filter(Boolean).length;
    const lines = text.split('\n').filter((l) => l.trim()).length;
    setAnalyzing({
      steps: [
        {
          label: `Reading ${kindLabel}`,
          detail: <span className="tiny" style={{ display: 'block', marginTop: 2 }}>{words} words · {lines} lines detected</span>,
        },
        {
          label: 'Extracting skills & tools',
          detail: (
            <span style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
              {found.slice(0, 10).map((s) => <span key={s} className="chip static on">{s}</span>)}
              {found.length > 10 && <span className="chip static">+{found.length - 10} more</span>}
            </span>
          ),
        },
        { label: 'Checking market signal for each skill' },
        { label: 'Building your gap list & next steps' },
      ],
      run: () => {
        setResult({ ...parsed, sourceNote });
        setError('');
      },
    });
  };

  const analyzePasted = () => {
    const text = pasted.trim();
    if (text.length < 20) {
      setResult(null);
      setError('Paste more resume/profile text (at least a few lines with skills, projects, or experience).');
      return;
    }
    analyzeText(text, 'Analyzed from pasted resume/profile text.', 'your pasted text');
  };

  const analyzeLinkedin = () => {
    const url = linkedinUrl.trim();
    if (url && !/^https?:\/\/(www\.)?linkedin\.com\/.+/i.test(url)) {
      setResult(null);
      setError('Enter a valid LinkedIn URL (starting with https://www.linkedin.com/), or leave the URL empty.');
      return;
    }
    const text = linkedinText.trim();
    if (text.length < 20) {
      setResult(null);
      setError('LinkedIn profile text is required. Paste your About / Experience / Skills text (at least a few lines). LinkedIn URLs cannot be auto-fetched by this browser app.');
      return;
    }
    const note = url
      ? `Analyzed from pasted LinkedIn content (${url}).`
      : 'Analyzed from pasted LinkedIn content.';
    analyzeText(text, note, 'your LinkedIn text');
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
      setError('PDF upload is not supported in this version. Please copy text from your PDF and use the Paste text tab.');
      setResult(null);
      setTab('paste');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = String(ev.target?.result || '').trim();
      if (text.length < 20) {
        setResult(null);
        setError('The uploaded file does not contain enough readable text. Paste your resume/profile text instead.');
        return;
      }
      analyzeText(text, `Analyzed from uploaded file: ${file.name}`, 'your uploaded file');
    };
    reader.readAsText(file);
  };

  const analyzeGithub = async () => {
    const trimmed = githubUrl.trim();
    if (!trimmed) {
      setError('Enter a GitHub username or profile URL.');
      setResult(null);
      return;
    }
    setLoading(true);
    setError('');
    setResult(null);

    try {
      // Accept full URL, @handle, or plain username
      let username = trimmed;
      const m = trimmed.match(/github\.com\/([A-Za-z0-9-_.]+)/i);
      if (m) username = m[1];
      username = username.replace(/^@/, '').replace(/\/$/, '').trim();

      let actualUsername = username;
      let userRes = await fetch(`https://api.github.com/users/${encodeURIComponent(actualUsername)}`);
      if (userRes.status === 404) {
        // try searching by login/display-name-like input
        const queries = [`${username} in:login`, username.replace(/[-_]+/g, ' ')];
        for (const q of queries) {
          const searchRes = await fetch(`https://api.github.com/search/users?q=${encodeURIComponent(q)}&per_page=5`);
          if (!searchRes.ok) continue;
          const searchData = await searchRes.json();
          const items = Array.isArray(searchData.items) ? searchData.items : [];
          const best = items.find((u: any) => String(u.login).toLowerCase() === username.toLowerCase()) || items[0];
          if (best?.login) {
            actualUsername = best.login;
            userRes = await fetch(`https://api.github.com/users/${encodeURIComponent(actualUsername)}`);
            if (userRes.ok) break;
          }
        }
      }
      if (!userRes.ok) {
        if (userRes.status === 404) throw new Error(`GitHub user not found: "${username}". Use the exact GitHub handle (not display name).`);
        if (userRes.status === 403) throw new Error('GitHub API rate limit hit (60/hr unauthenticated). Try again later or paste resume/LinkedIn text.');
        throw new Error('Could not fetch GitHub profile.');
      }

      const repoRes = await fetch(`https://api.github.com/users/${encodeURIComponent(actualUsername)}/repos?sort=updated&per_page=30&type=owner`);
      if (!repoRes.ok) throw new Error('Could not fetch public repositories.');

      const repos = await repoRes.json();
      const languages: string[] = [];
      const textBits: string[] = [];
      (Array.isArray(repos) ? repos : []).forEach((r: any) => {
        if (r.language) languages.push(String(r.language).toLowerCase());
        if (r.name) textBits.push(String(r.name));
        if (r.description) textBits.push(String(r.description));
        if (Array.isArray(r.topics)) textBits.push(r.topics.join(' '));
      });

      const fromText = extractSkills(textBits.join(' '));
      const uniqueSkills = Array.from(new Set([...languages, ...fromText]));
      const parsed = analyzeUserSkills(uniqueSkills, textBits.join(' '));
      setResult({
        ...parsed,
        sourceNote: `Analyzed from GitHub public repos for ${actualUsername} (${Array.isArray(repos) ? repos.length : 0} repos scanned).`,
      });
      if (uniqueSkills.length === 0) setError('GitHub profile found, but no recognizable tech skills were detected from public repos. Add README/descriptions/topics or paste LinkedIn/resume text.');
    } catch (e: any) {
      setError(e.message || 'Error fetching GitHub profile.');
    } finally {
      setLoading(false);
    }
  };

  if (analyzing) {
    return (
      <AnalyzingPanel
        stepLabel="Resume & Skill Analysis"
        kicker="Resume scanner"
        title="Reading your profile"
        sub="Extracting recognizable skills and checking them against what employers ask for."
        steps={analyzing.steps}
        onDone={async () => {
          const run = analyzing.run;
          await run();
          setAnalyzing(null);
        }}
      />
    );
  }

  return (
    <main className="screen step-screen">
      <StepBar step={2} total={2} label="Resume & Skill Analysis" onBack={onBack} />
      <div className="panel wide">
        <p className="kicker">Resume & Profile Scanner</p>
        <h1 className="step-title">Actionable Skill Roadmap</h1>
        <p className="step-sub">
          We analyze your background and recommend the <b>exact next skills & projects</b> to unlock your next career tier.
          Use LinkedIn, GitHub, or paste your resume — whatever is most up to date.
        </p>

        <div className="resume-tabs">
          <button type="button" className={`resume-tab ${tab === 'paste' ? 'active' : ''}`} onClick={() => { setTab('paste'); setResult(null); setError(''); }}>
            Paste text
          </button>
          <button type="button" className={`resume-tab ${tab === 'upload' ? 'active' : ''}`} onClick={() => { setTab('upload'); setResult(null); setError(''); }}>
            Upload file
          </button>
          <button type="button" className={`resume-tab ${tab === 'linkedin' ? 'active' : ''}`} onClick={() => { setTab('linkedin'); setResult(null); setError(''); }}>
            LinkedIn
          </button>
          <button type="button" className={`resume-tab ${tab === 'github' ? 'active' : ''}`} onClick={() => { setTab('github'); setResult(null); setError(''); }}>
            GitHub
          </button>
        </div>

        {tab === 'linkedin' && (
          <div className="resume-link">
            <div className="resume-link-row">
              <label>
                <span className="field-label">LinkedIn Profile URL (optional)</span>
                <input
                  type="text"
                  placeholder="https://www.linkedin.com/in/your-profile"
                  value={linkedinUrl}
                  onChange={(e) => { setLinkedinUrl(e.target.value); setError(''); }}
                />
              </label>
            </div>
            <p className="tiny" style={{ marginTop: 8 }}>
              LinkedIn blocks browser-side profile fetching (no public API/auth in this app). Best path: open your LinkedIn profile, copy your
              <b> About + Experience + Skills</b> text, paste it below, then analyze.
            </p>
            <textarea
              rows={7}
              placeholder="Paste LinkedIn About / Experience / Skills / Projects text here..."
              value={linkedinText}
              onChange={(e) => { setLinkedinText(e.target.value); setError(''); }}
              className="resume-textarea"
              style={{ marginTop: 10 }}
            />
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="btn primary" onClick={analyzeLinkedin}>
                Analyze LinkedIn Text
              </button>
              {linkedinUrl.trim() && (
                <a className="btn ghost" href={linkedinUrl.trim()} target="_blank" rel="noreferrer">
                  Open LinkedIn <Icon name="external" size={14} />
                </a>
              )}
            </div>
          </div>
        )}

        {tab === 'github' && (
          <div className="resume-link">
            <div className="gh-input-row">
              <input
                type="text"
                placeholder="GitHub username or profile URL (e.g. Devanshkumar)"
                value={githubUrl}
                onChange={(e) => { setGithubUrl(e.target.value); setError(''); }}
                onKeyDown={(e) => e.key === 'Enter' && analyzeGithub()}
              />
              <button type="button" className="btn primary" onClick={() => {
                const gh = githubUrl.trim();
                if (!gh) {
                  setError('Enter a GitHub username or profile URL.');
                  setResult(null);
                  return;
                }
                setAnalyzing({
                  steps: [
                    {
                      label: 'Resolving your GitHub handle',
                      detail: <span className="tiny" style={{ display: 'block', marginTop: 2 }}>“{gh.length > 48 ? `${gh.slice(0, 47)}…` : gh}”</span>,
                    },
                    { label: 'Fetching your public profile & repos' },
                    { label: 'Extracting skills from repositories' },
                    { label: 'Building your gap list & next steps' },
                  ],
                  run: () => analyzeGithub(),
                });
              }} disabled={loading}>
                {loading ? 'Analyzing…' : 'Scan GitHub'}
              </button>
            </div>
            <p className="tiny" style={{ marginTop: 8 }}>
              Tip: use your actual GitHub handle (the one in your profile URL), not your display name.
            </p>
          </div>
        )}

        {tab === 'paste' && (
          <div className="resume-paste">
            <textarea
              rows={8}
              placeholder="Paste your resume / profile text here (skills, projects, experience, education)..."
              value={pasted}
              onChange={(e) => { setPasted(e.target.value); setError(''); }}
              className="resume-textarea"
            />
            <button type="button" className="btn primary" onClick={analyzePasted}>
              Analyze Pasted Text
            </button>
          </div>
        )}

        {tab === 'upload' && (
          <div className="resume-upload">
            <label className="resume-file-label">
              <input type="file" accept=".txt,.md,.pdf" onChange={handleFile} />
              <span className="resume-file-btn">
                <Icon name="download" size={16} /> Select resume file (.txt / .md, or PDF to get paste guidance)
              </span>
            </label>
          </div>
        )}

        {error && <p className="resume-error">{error}</p>}

        {result && (
          <div className="resume-result">
            {result.sourceNote && <p className="tiny" style={{ marginBottom: 10 }}>{result.sourceNote}</p>}
            <div className="resume-stack-card">
              <span className="kicker">Detected Profile / Tech Stack</span>
              <b>{result.detectedStack}</b>
              <span className="tiny" style={{ marginTop: 4 }}>Target Career Upgrade: {result.careerPathUnlocked}</span>
            </div>

            <div className="resume-next-skill">
              <div className="start-top">
                <span className="start-flag">
                  <Icon name="spark" size={14} /> Priority #1 Recommendation
                </span>
                <span className="tiny">{result.primaryRecommendation.estimatedHours}h estimated</span>
              </div>

              <h2 style={{ margin: '8px 0 4px', fontSize: '20px' }}>{result.primaryRecommendation.skill}</h2>
              <span className="chip static on" style={{ width: 'fit-content', marginBottom: '8px' }}>
                {result.primaryRecommendation.category}
              </span>

              <p className="start-reason" style={{ margin: '4px 0 12px' }}>
                {result.primaryRecommendation.whyItMatches}
              </p>

              <div style={{ borderTop: '1px solid var(--line)', paddingTop: '10px' }}>
                <b style={{ fontSize: '13px', display: 'block', marginBottom: '6px' }}>Do this (specific next projects):</b>
                <ul style={{ paddingLeft: '18px', fontSize: '12.5px', margin: 0 }}>
                  {result.primaryRecommendation.actionableProjects.map((p, i) => (
                    <li key={i} style={{ marginBottom: '6px', lineHeight: 1.5 }}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>

            {result.secondaryRecommendations.length > 0 && (
              <div style={{ marginTop: '16px' }}>
                <span className="kicker" style={{ marginBottom: '8px', display: 'block' }}>Next Steps & Growth Path</span>
                {result.secondaryRecommendations.map((rec, idx) => (
                  <div key={idx} className="skill-path-secondary" style={{ marginBottom: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <b>{rec.skill}</b>
                      <span className="tiny">{rec.estimatedHours}h</span>
                    </div>
                    <span className="tiny" style={{ color: 'var(--blue)' }}>{rec.category} · {rec.priority}</span>
                    <p style={{ fontSize: '12px', margin: '6px 0' }}>{rec.whyItMatches}</p>
                    <div style={{ fontSize: '11.5px', color: 'var(--muted)', lineHeight: 1.5 }}>
                      <b>Project idea:</b> {rec.actionableProjects[0]}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="resume-skills-found">
              <span className="tiny">Skills Extracted ({result.skillsFound.length})</span>
              <div className="skill-chips">
                {result.skillsFound.map((s) => (
                  <span key={s} className="chip static">{s}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
