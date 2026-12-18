/**
 * Job descriptions with skills, indicative India pay ranges, and
 * step-by-step entry routes. Pay figures are broad 2025–26 market ranges
 * (CTC, metros/product firms at the top end) — indicative, not promises.
 */

export interface JobLink {
  name: string;
  url: string;
}

export interface JobProfile {
  id: string;
  title: string;
  category: string;
  tagline: string;
  summary: string;
  dayToDay: string[];
  /** Concrete things the person works with: systems, artifacts, documents, people. */
  workWith: string[];
  /** Nature of the work: setting, pace, collaboration, pressure points. */
  workStyle: string;
  skills: string[];
  tools: string[];
  pay: { level: string; range: string }[];
  workModes: string;
  growth: string;
  howToStart: string[];
  certifications?: JobLink[];
  links: JobLink[];
  relatedTargetId?: string;
  relatedTargetLabel?: string;
}

const NAUKRI: JobLink = { name: 'Naukri.com — live openings', url: 'https://www.naukri.com/' };
const LINKEDIN_JOBS: JobLink = { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs' };
const NCS: JobLink = { name: 'National Career Service (Govt. of India)', url: 'https://ncs.gov.in/' };

export const JOB_CATEGORIES = [
  'All',
  'Software & IT',
  'Data & AI',
  'Security & Cloud',
  'Design & Product',
  'Business & Finance',
  'Government',
] as const;

const RAW_JOBS: Omit<JobProfile, 'workWith' | 'workStyle'>[] = [
  {
    id: 'sde',
    title: 'Software Development Engineer',
    category: 'Software & IT',
    tagline: 'Builds the product itself — code, systems and features',
    summary:
      'The core engineering role in startups, product companies and IT services. Interviews test DSA, CS fundamentals and one language in depth; the job itself is shipping reliable features with a team.',
    dayToDay: [
      'Write and review production code with your team',
      'Break features into tickets and estimate effort',
      'Debug production issues and improve performance',
      'Design APIs and database schemas with senior engineers',
    ],
    skills: ['DSA & problem solving', 'One language in depth (Java/Python/C++/JS)', 'DBMS & SQL', 'Operating systems & networks basics', 'Git & code review etiquette'],
    tools: ['Git/GitHub', 'VS Code / IntelliJ', 'Postman', 'Docker basics', 'Jira / Linear'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹6–14 LPA · product firms ₹18–30 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹15–35 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹35–80 LPA+' },
    ],
    workModes: 'Hybrid & remote common in product companies; services firms mostly office/hybrid.',
    growth: 'SDE → Senior SDE → Staff/Principal Engineer, or into engineering management.',
    howToStart: [
      'Master one language plus DSA (arrays → graphs → DP) with daily practice',
      'Revise DBMS, OS and Computer Networks to interview depth',
      'Ship two explainable projects (one deployed, one with tests)',
      'Apply to internships early; referrals beat cold applications',
      'Practise mock interviews weekly in the final 2 months',
    ],
    links: [NAUKRI, LINKEDIN_JOBS, NCS],
    relatedTargetId: 'sde',
    relatedTargetLabel: 'SDE',
  },
  {
    id: 'fullstack-developer',
    title: 'Full-Stack Developer',
    category: 'Software & IT',
    tagline: 'Owns a feature end-to-end: UI, API, database, deployment',
    summary:
      'Startups and agencies hire full-stacks to ship whole products without waiting on specialists. Depth in one side (frontend or backend) plus competence in the other is the usual expectation.',
    dayToDay: [
      'Build screens in React and APIs in Node/Java/Python',
      'Design database tables and write migrations',
      'Wire auth, payments and third-party APIs',
      'Deploy and monitor your own features',
    ],
    skills: ['HTML, CSS & JavaScript', 'React (or one frontend framework)', 'Node/Express or equivalent backend', 'SQL & schema design', 'Git, deployment & env handling'],
    tools: ['React', 'Node.js', 'PostgreSQL/MongoDB', 'Docker', 'Vercel / AWS / Render'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹5–10 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹12–28 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹28–60 LPA' },
    ],
    workModes: 'Remote-friendly; startups hire heavily.',
    growth: 'Senior full-stack → tech lead/architect, or specialise frontend/backend.',
    howToStart: [
      'Learn HTML/CSS/JS properly, then React with state & routing',
      'Build REST APIs with auth and a real database',
      'Deploy one full project with a live demo link',
      'Add tests and a strong README to that project',
      'Apply with the live demo attached — it shortlists faster than a resume',
    ],
    links: [NAUKRI, LINKEDIN_JOBS],
    relatedTargetId: 'fullstack',
    relatedTargetLabel: 'Full-Stack Developer',
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    category: 'Data & AI',
    tagline: 'Turns raw data into decisions businesses act on',
    summary:
      'Analysts live in SQL, Excel and a BI tool, answering questions for product, finance and ops teams. Communication matters as much as technique — your output is a recommendation, not a chart.',
    dayToDay: [
      'Query databases to answer business questions',
      'Build dashboards (Power BI/Tableau) for teams',
      'Clean messy data and document definitions',
      'Present findings and defend assumptions in meetings',
    ],
    skills: ['SQL (joins, window functions)', 'Excel (lookups, pivots)', 'Power BI or Tableau', 'Statistics basics', 'Storytelling with data'],
    tools: ['PostgreSQL/MySQL', 'Power BI', 'Excel / Sheets', 'Python + pandas (plus)', 'dbt basics (plus)'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹4–8 LPA' },
      { level: 'Mid (3–5 yrs)', range: '₹9–18 LPA' },
      { level: 'Senior (6+ yrs)', range: '₹18–35 LPA' },
    ],
    workModes: 'Hybrid common; analytics services are office-heavy.',
    growth: 'Senior Analyst → Analytics Lead, or pivot to Data Scientist / Product Analyst.',
    howToStart: [
      'Master SQL and Excel first — they decide most fresher screens',
      'Learn Power BI with one end-to-end dashboard project',
      'Add Python/pandas for larger, messier datasets',
      'Publish projects with a written insight summary',
      'Practise case-style questions (estimation, metrics)',
    ],
    links: [NAUKRI, LINKEDIN_JOBS, { name: 'Microsoft Learn — Power BI path (free)', url: 'https://learn.microsoft.com/en-us/training/powerplatform/power-bi' }],
    relatedTargetId: 'data-analyst',
    relatedTargetLabel: 'Data Analyst',
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    category: 'Data & AI',
    tagline: 'Builds models that predict, churn-score and recommend',
    summary:
      'A hybrid of statistics, ML engineering and business problem-framing. Fresher roles are competitive and often need a strong project portfolio or a relevant postgraduate degree.',
    dayToDay: [
      'Frame business problems as modelling tasks',
      'Train, validate and explain models',
      'Run A/B tests and read results for product teams',
      'Partner with engineers to productionise models',
    ],
    skills: ['Maths for ML — calculus (differentiation + integrals), linear algebra, probability & statistics', 'Machine learning (sklearn)', 'Python (numpy, pandas)', 'SQL', 'Experiment design & A/B testing', 'Communication'],
    tools: ['Python & Jupyter', 'scikit-learn', 'SQL', 'Git', 'MLflow basics'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹7–12 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹15–30 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹30–60 LPA' },
    ],
    workModes: 'Remote/hybrid in product firms; services roles are more office-based.',
    growth: 'Senior DS → Lead/Principal DS, or into ML Engineering / DS management.',
    howToStart: [
      'Build statistics and probability intuition first',
      'Learn ML fundamentals with sklearn pipelines',
      'Ship one deployed model project end-to-end',
      'Practise product/statistics interview cases',
      'Consider a PG (MTech/MS/stats) if targeting top product firms',
    ],
    links: [NAUKRI, LINKEDIN_JOBS],
    relatedTargetId: 'ai-ml',
    relatedTargetLabel: 'AI/ML',
  },
  {
    id: 'ml-engineer',
    title: 'Machine Learning Engineer',
    category: 'Data & AI',
    tagline: 'Takes models to production — reliably, at scale',
    summary:
      'MLEs sit between data science and platform engineering: APIs, pipelines, monitoring and cost. With GenAI demand, LLM apps, RAG and evaluation skills are the fastest route in.',
    dayToDay: [
      'Deploy models behind APIs with tests and monitoring',
      'Build data/ML pipelines (batch and streaming)',
      'Track drift, latency and inference cost',
      'Ship LLM features with RAG and guardrails',
    ],
    skills: ['Python engineering', 'ML fundamentals', 'Maths for ML — calculus, linear algebra, probability', 'APIs & service design', 'Docker & cloud basics', 'LLM/RAG & evaluation (GenAI)'],
    tools: ['FastAPI', 'Docker', 'AWS/GCP ML services', 'MLflow', 'Vector databases'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹8–14 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹18–35 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹35–70 LPA' },
    ],
    workModes: 'Remote/hybrid common.',
    growth: 'MLE → Senior/Staff MLE or ML Platform engineering.',
    howToStart: [
      'Get production-grade Python (typing, testing, packaging)',
      'Learn ML fundamentals, then deployment (FastAPI + Docker)',
      'Build one RAG/LLM app with evaluation metrics',
      'Learn cloud ML services on the free tier',
      'Contribute to an open-source ML repo for proof of work',
    ],
    links: [NAUKRI, LINKEDIN_JOBS, { name: 'Hugging Face Learn (free)', url: 'https://huggingface.co/learn' }],
    relatedTargetId: 'ai-ml',
    relatedTargetLabel: 'AI/ML',
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    category: 'Security & Cloud',
    tagline: 'Defends systems — watches logs, hunts threats, responds to incidents',
    summary:
      'SOC and security-analyst roles are the standard entry point. Employers screen for networking/Linux fluency plus a baseline cert (Security+); hands-on labs separate applicants.',
    dayToDay: [
      'Monitor SIEM alerts and triage incidents',
      'Patch and harden systems with IT teams',
      'Run vulnerability scans and track fixes',
      'Document incidents and lessons learned',
    ],
    skills: ['Networking (TCP/IP, DNS, HTTP)', 'Linux administration', 'Web fundamentals & OWASP Top 10', 'SIEM/log analysis basics', 'Python/Bash scripting'],
    tools: ['Burp Suite', 'Nmap', 'Wireshark', 'Splunk/Elastic (SIEM)', 'TryHackMe/HackTheBox labs'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹4–8 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹10–22 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹24–50 LPA' },
    ],
    workModes: 'SOC roles include shift work; hybrid common.',
    growth: 'Analyst → Senior Analyst/Threat Hunter → Security Engineer or GRC specialist.',
    howToStart: [
      'Lock down networking + Linux fundamentals',
      'Complete TryHackMe/PortSwigger beginner paths (20+ labs)',
      'Earn CompTIA Security+ (SY0-701)',
      'Write up 2–3 CTF/lab findings publicly',
      'Apply to SOC analyst and IT-security associate roles',
    ],
    certifications: [{ name: 'CompTIA Security+ (SY0-701)', url: 'https://www.comptia.org/certifications/security' }],
    links: [NAUKRI, LINKEDIN_JOBS, { name: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security/all-labs' }],
    relatedTargetId: 'cyber',
    relatedTargetLabel: 'Cybersecurity Analyst',
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer (AWS / Azure)',
    category: 'Security & Cloud',
    tagline: 'Designs, deploys and runs cloud infrastructure',
    summary:
      'Firms migrating to AWS/Azure hire cloud engineers to build VPCs, identity, compute and cost controls. One associate cert (AWS SAA or Azure AZ-104) plus hands-on labs is the standard entry ticket.',
    dayToDay: [
      'Provision infrastructure (often as code)',
      'Manage IAM, networks and backups',
      'Troubleshoot deployments and cost spikes',
      'Automate routine operations',
    ],
    skills: ['One cloud deep (AWS or Azure)', 'Networking & IAM', 'Linux basics', 'Scripting (CLI/PowerShell/Python)', 'IaC basics (Terraform)'],
    tools: ['AWS / Azure consoles', 'Terraform', 'Docker', 'CloudWatch/Azure Monitor', 'Git'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹5–9 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹12–26 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹28–55 LPA' },
    ],
    workModes: 'Hybrid/remote common.',
    growth: 'Cloud Engineer → Senior/Architect, or specialise DevOps/SRE.',
    howToStart: [
      'Pick one cloud and learn its core services hands-on',
      'Clear the associate cert (AWS SAA-C03 or AZ-104)',
      'Deploy 2 projects (a 3-tier app + a serverless one)',
      'Learn Terraform basics and CI/CD pipelines',
      'Put live demos and cost-optimisation notes in GitHub',
    ],
    certifications: [
      { name: 'AWS Certified Solutions Architect – Associate', url: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/' },
      { name: 'Microsoft Azure Administrator (AZ-104)', url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/' },
    ],
    links: [NAUKRI, LINKEDIN_JOBS],
    relatedTargetId: 'aws-saa',
    relatedTargetLabel: 'AWS Solutions Architect',
  },
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    category: 'Security & Cloud',
    tagline: 'Makes releases boring: pipelines, infra and reliability',
    summary:
      'DevOps hires mostly at mid-level — freshers enter via cloud/support roles first. CI/CD, containers, IaC and observability are the core toolkit; scripting fluency is assumed.',
    dayToDay: [
      'Maintain CI/CD pipelines for application teams',
      'Manage Kubernetes clusters and environments',
      'Automate provisioning with Terraform',
      'Respond to incidents and improve reliability metrics',
    ],
    skills: ['Linux & shell scripting', 'CI/CD (GitHub Actions/Jenkins)', 'Docker & Kubernetes', 'Terraform / IaC', 'Monitoring & logging'],
    tools: ['GitHub Actions', 'Docker/Kubernetes', 'Terraform', 'Prometheus/Grafana', 'AWS/Azure/GCP'],
    pay: [
      { level: 'Entry (1–3 yrs)', range: '₹6–10 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹14–30 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹32–65 LPA' },
    ],
    workModes: 'Hybrid/remote common.',
    growth: 'DevOps → SRE / Platform Engineer → Engineering leadership.',
    howToStart: [
      'Start with Linux, Git and one cloud provider',
      'Automate a sample app’s deployment with GitHub Actions',
      'Learn Docker, then Kubernetes basics hands-on',
      'Pick up Terraform for infrastructure as code',
      'Target cloud/support roles first if openings say 2+ years',
    ],
    links: [NAUKRI, LINKEDIN_JOBS],
    relatedTargetId: 'fullstack',
    relatedTargetLabel: 'Full-Stack Developer',
  },
  {
    id: 'network-engineer',
    title: 'Network Engineer',
    category: 'Security & Cloud',
    tagline: 'Keeps offices, campuses and data centres connected',
    summary:
      'Designs, configures and troubleshoots enterprise networks. Cisco CCNA remains the standard fresher filter; firewall and cloud-networking skills raise the ceiling.',
    dayToDay: [
      'Configure switches, routers and firewalls',
      'Diagnose connectivity and DNS/VPN issues',
      'Plan subnetting and VLAN layouts',
      'Document network diagrams and changes',
    ],
    skills: ['Routing & switching', 'IPv4 subnetting speed', 'Firewalls & VPNs', 'Troubleshooting methodology', 'Packet analysis'],
    tools: ['Cisco IOS / Packet Tracer', 'Wireshark', 'Nmap', 'SolarWinds-style monitoring'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹3.5–7 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹8–16 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹18–35 LPA' },
    ],
    workModes: 'Mostly onsite/hybrid (hardware nearby).',
    growth: 'NOC Engineer → Network Engineer → Network Architect / Security.',
    howToStart: [
      'Master subnetting till it is reflex-speed',
      'Clear Cisco CCNA (200-301) with Packet Tracer labs',
      'Learn one firewall platform basics (FortiGate/Palo Alto concepts)',
      'Apply to NOC/network associate roles',
    ],
    certifications: [{ name: 'Cisco CCNA (200-301)', url: 'https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/associate/ccna.html' }],
    links: [NAUKRI, LINKEDIN_JOBS, NCS],
    relatedTargetId: 'ccna',
    relatedTargetLabel: 'Cisco CCNA',
  },
  {
    id: 'qa-engineer',
    title: 'QA Engineer / SDET',
    category: 'Software & IT',
    tagline: 'Breaks software before users do — increasingly by automating',
    summary:
      'Manual testing alone is a shrinking niche; automation (Playwright/Selenium/Cypress) plus API testing is where pay and growth are. SDETs code like developers.',
    dayToDay: [
      'Design test cases from requirements',
      'Automate regression suites in CI',
      'File crisp bugs with reproduction steps',
      'Test APIs with Postman/REST checks',
    ],
    skills: ['Testing fundamentals & bug reporting', 'One automation stack (Playwright/Selenium)', 'API testing', 'SQL basics', 'CI basics'],
    tools: ['Playwright / Selenium', 'Postman', 'Jira', 'Git', 'Jenkins/GitHub Actions'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹4–7 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹9–20 LPA' },
      { level: 'Senior SDET (7+ yrs)', range: '₹20–40 LPA' },
    ],
    workModes: 'Hybrid common.',
    growth: 'QA → Senior QA → SDET, or into development.',
    howToStart: [
      'Learn testing concepts with a portfolio test project',
      'Automate a real website’s flows with Playwright',
      'Add API testing (Postman + collections)',
      'Learn one programming language to test-development depth',
      'Contribute tests to an open-source project',
    ],
    links: [NAUKRI, LINKEDIN_JOBS],
  },
  {
    id: 'mobile-developer',
    title: 'Mobile App Developer',
    category: 'Software & IT',
    tagline: 'Ships Android/iOS apps users touch every day',
    summary:
      'Flutter/React Native dominate Indian hiring since one codebase covers both stores. Store publishing, offline sync and performance are interview staples.',
    dayToDay: [
      'Build screens and flows from designs',
      'Integrate APIs, auth and local storage',
      'Fix crash reports from store consoles',
      'Release builds to Play Store / App Store',
    ],
    skills: ['Flutter or React Native', 'Dart/JavaScript basics', 'REST API integration', 'App lifecycle & publishing', 'State management'],
    tools: ['Flutter / React Native', 'Firebase', 'Git', 'Android Studio / Xcode basics', 'Fastlane basics'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹4–9 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹10–24 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹25–50 LPA' },
    ],
    workModes: 'Hybrid/remote common.',
    growth: 'Mobile Dev → Senior/Lead, or full-stack breadth.',
    howToStart: [
      'Pick Flutter or React Native and build 2 complete apps',
      'Publish one app to the Play Store (even a utility)',
      'Learn state management + API integration deeply',
      'Add Firebase (auth, notifications, analytics)',
      'Apply with Play Store links attached',
    ],
    links: [NAUKRI, LINKEDIN_JOBS],
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    category: 'Design & Product',
    tagline: 'Designs flows users understand without instructions',
    summary:
      'Portfolio decides hiring — not certificates. Research, wireframes, polished UI and developer-handoff skills separate juniors from seniors.',
    dayToDay: [
      'Interview users and map journeys',
      'Wireframe and prototype in Figma',
      'Maintain design systems with engineers',
      'Test designs and iterate from feedback',
    ],
    skills: ['Figma mastery', 'UX research basics', 'Interaction & visual design', 'Design systems', 'HTML/CSS literacy'],
    tools: ['Figma', 'FigJam/Miro', 'Maze/UserTesting basics', 'Notion'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹4–8 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹9–20 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹22–45 LPA' },
    ],
    workModes: 'Hybrid/remote common in product startups.',
    growth: 'UI/UX Designer → Senior/Product Designer → Design Lead.',
    howToStart: [
      'Master Figma (components, auto-layout, prototyping)',
      'Redesign 2 real apps as portfolio case studies',
      'Learn research basics with 3–4 user interviews',
      'Build one design-system exercise',
      'Apply with a portfolio site, not just a resume',
    ],
    links: [NAUKRI, LINKEDIN_JOBS, { name: 'Google UX Design Certificate (Coursera)', url: 'https://www.coursera.org/professional-certificates/google-ux-design' }],
  },
  {
    id: 'product-manager',
    title: 'Product Manager',
    category: 'Design & Product',
    tagline: 'Owns what gets built — and why it should exist',
    summary:
      'PMs sit between users, business and engineering. Almost no one is hired as a PM straight from college except via APM programmes; engineers/analysts/designers often pivot in after 2–4 years.',
    dayToDay: [
      'Talk to users and mine product analytics',
      'Write problem statements and PRDs',
      'Prioritise roadmaps with engineering',
      'Define success metrics and read experiments',
    ],
    skills: ['Product discovery', 'Analytics & metrics (SQL/basic)', 'Roadmapping & prioritisation', 'Stakeholder communication', 'Agile delivery fluency'],
    tools: ['Mixpanel/Amplitude basics', 'Jira/Linear', 'Figma', 'Notion', 'SQL (read-level)'],
    pay: [
      { level: 'APM / Fresher PM', range: '₹10–18 LPA (product firms higher)' },
      { level: 'PM (3–6 yrs)', range: '₹20–40 LPA' },
      { level: 'Senior PM (7+ yrs)', range: '₹40–80 LPA+' },
    ],
    workModes: 'Hybrid/remote in product companies.',
    growth: 'PM → Senior PM → Group PM / Head of Product.',
    howToStart: [
      'Enter via SDE/analyst/designer and own features end-to-end',
      'Learn SQL + product analytics to read your own funnels',
      'Write 2 public product teardowns/case studies',
      'Apply to APM programmes (Flipkart, Razorpay, etc. cycles)',
      'PMP/Agile certs help later, rarely at entry',
    ],
    links: [NAUKRI, LINKEDIN_JOBS],
    relatedTargetId: 'pmp',
    relatedTargetLabel: 'PMP',
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    category: 'Business & Finance',
    tagline: 'Translates business problems into buildable requirements',
    summary:
      'BAs bridge stakeholders and delivery teams: process mapping, requirements, UAT and reporting. BFSI and consulting hire the most; domain knowledge (banking/insurance) is a big plus.',
    dayToDay: [
      'Run stakeholder workshops and interviews',
      'Document requirements (BRD/FRD) and user stories',
      'Support UAT and go-live',
      'Build MIS reports for management',
    ],
    skills: ['Requirement elicitation', 'Process mapping (BPMN basics)', 'SQL & Excel reporting', 'UAT/test design basics', 'Communication & documentation'],
    tools: ['Jira/Confluence', 'Excel/Power BI', 'SQL', 'Visio/Lucidchart'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹4–8 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹9–18 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹18–35 LPA' },
    ],
    workModes: 'Hybrid common; consulting roles travel to client sites.',
    growth: 'BA → Senior BA → Product Manager / Consulting_lead paths.',
    howToStart: [
      'Learn Excel + SQL reporting to working level',
      'Master requirement documentation with a sample project',
      'Pick one domain (banking/insurance/e-commerce) and learn its terms',
      'Practise UAT cases on a known app',
      'Apply via fresher BA/functional-consultant roles',
    ],
    links: [NAUKRI, LINKEDIN_JOBS, NCS],
  },
  {
    id: 'digital-marketer',
    title: 'Digital Marketing Specialist',
    category: 'Business & Finance',
    tagline: 'Grows funnels with SEO, ads and content that converts',
    summary:
      'Performance marketers who can actually run profitable ad accounts are scarce and well-paid. Portfolio = campaigns you ran (even personal pages/brands) with numbers attached.',
    dayToDay: [
      'Run Google/Meta ads and watch CAC daily',
      'Plan content calendars and SEO pages',
      'Analyse funnels and landing-page conversion',
      'Report growth experiments to leadership',
    ],
    skills: ['SEO fundamentals', 'Google & Meta ads', 'Analytics (GA4 basics)', 'Content & copywriting', 'Landing-page CRO basics'],
    tools: ['Google Ads', 'Meta Ads Manager', 'GA4', 'Search Console', 'WordPress/Webflow'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹3–6 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹7–15 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹16–32 LPA' },
    ],
    workModes: 'Remote/agency-hybrid very common.',
    growth: 'Specialist → Growth Manager / Head of Marketing.',
    howToStart: [
      'Learn SEO + Google Ads fundamentals (free certs first)',
      'Run a real budget (even ₹5k) on ads for a page/brand',
      'Build a personal site/blog and rank one keyword',
      'Learn GA4 and read funnels properly',
      'Apply with campaign screenshots and metrics',
    ],
    certifications: [
      { name: 'Google Digital Marketing & E-commerce Certificate', url: 'https://www.coursera.org/professional-certificates/google-digital-marketing' },
    ],
    links: [NAUKRI, LINKEDIN_JOBS, { name: 'Google Skillshop (free certs)', url: 'https://skillshop.google.com/' }],
  },
  {
    id: 'project-manager',
    title: 'Project Manager (PMP)',
    category: 'Business & Finance',
    tagline: 'Delivers projects on time, on budget, with the right people',
    summary:
      'Delivery/PM roles in IT services and construction-adjacent tech. PMP needs documented experience (35 months with a degree), so most enter as coordinators/analysts first.',
    dayToDay: [
      'Build plans, track milestones and risks',
      'Run stand-ups, reviews and client updates',
      'Manage scope changes and budgets',
      'Coordinate vendors and cross-team dependencies',
    ],
    skills: ['Planning & scheduling', 'Risk & issue management', 'Agile/hybrid delivery', 'Stakeholder communication', 'Budget tracking'],
    tools: ['MS Project/Jira', 'Smartsheet/Asana', 'Power BI reporting', 'Confluence'],
    pay: [
      { level: 'Entry PM (0–3 yrs exp.)', range: '₹6–12 LPA' },
      { level: 'Mid (4–8 yrs)', range: '₹14–28 LPA' },
      { level: 'Senior (9+ yrs)', range: '₹30–55 LPA' },
    ],
    workModes: 'Hybrid; global delivery centres common.',
    growth: 'PM → Program Manager → Delivery/PMO leadership.',
    howToStart: [
      'Collect documented project experience (even as coordinator)',
      'Complete 35 hours of PM education (PMI-approved)',
      'Study predictive + agile domains with scenario mocks',
      'Write the PMI experience application carefully',
      'Clear PMP (180 questions, scenario-heavy)',
    ],
    certifications: [{ name: 'PMP — PMI', url: 'https://www.pmi.org/certifications/project-management-pmp' }],
    links: [NAUKRI, LINKEDIN_JOBS],
    relatedTargetId: 'pmp',
    relatedTargetLabel: 'PMP',
  },
  {
    id: 'finance-analyst',
    title: 'Finance Analyst (CFA Track)',
    category: 'Business & Finance',
    tagline: 'Models, values and reports — the investment-banking pipeline',
    summary:
      'Equity research, FP&A and investment-ops roles hire for accounting fluency and Excel modelling. CFA/CA credentials move you up-market quickly; Level I alone already screens well.',
    dayToDay: [
      'Build financial models and forecasts in Excel',
      'Analyse statements and ratios for decisions',
      'Track markets, peers and earnings',
      'Prepare investment memos and decks',
    ],
    skills: ['Financial accounting (IFRS basics)', 'Excel modelling', 'Valuation (DCF, multiples)', 'Fixed income & equity basics', 'Ethics & compliance awareness'],
    tools: ['Excel (advanced)', 'Bloomberg basics', 'Capital IQ/FactSet (later)', 'Power BI'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹5–10 LPA · CA-track higher' },
      { level: 'Mid (3–6 yrs)', range: '₹12–28 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹30–65 LPA' },
    ],
    workModes: 'Hybrid; Mumbai/Bengaluru/Gurugram finance hubs.',
    growth: 'Analyst → Senior Analyst/Associate → VP (investment track) or FP&A leadership.',
    howToStart: [
      'Master accounting + Excel modelling with practice statements',
      'Enrol for CFA Level I (or CA Foundation if commerce-strong)',
      'Model one listed company end-to-end as a portfolio piece',
      'Follow earnings calls and RBI/SEBI updates weekly',
      'Apply to analyst/research/FP&A fresher roles',
    ],
    certifications: [
      { name: 'CFA Program — CFA Institute', url: 'https://www.cfainstitute.org/programs/cfa-program' },
      { name: 'ACCA', url: 'https://www.accaglobal.com/' },
    ],
    links: [NAUKRI, LINKEDIN_JOBS, { name: 'SEBI / RBI careers (regulator roles)', url: 'https://www.sebi.gov.in/' }],
    relatedTargetId: 'cfa-level-1',
    relatedTargetLabel: 'CFA Level I',
  },
  {
    id: 'it-support-engineer',
    title: 'IT Support Engineer',
    category: 'Software & IT',
    tagline: 'First line of help: hardware, accounts, access and apps',
    summary:
      'The classic fresher IT entry: helpdesk, desktop support and service-desk roles. Low pay ceiling, but it is a real foot in the door to cloud/security/admin paths within 2–3 years.',
    dayToDay: [
      'Resolve tickets for hardware, VPN and software issues',
      'Manage user accounts and access requests',
      'Image laptops and maintain asset inventory',
      'Escalate network/security issues correctly',
    ],
    skills: ['Windows & macOS basics', 'Active Directory concepts', 'Troubleshooting method', 'Ticketing discipline', 'Customer communication'],
    tools: ['ServiceNow/Jira', 'Remote desktop tools', 'Microsoft 365 admin basics', 'Basic PowerShell'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹3–5.5 LPA' },
      { level: 'Mid (3–5 yrs)', range: '₹6–12 LPA' },
      { level: 'Senior (6+ yrs)', range: '₹12–22 LPA' },
    ],
    workModes: 'Mostly onsite/hybrid (hands on hardware).',
    growth: 'Support → System Admin → Cloud/Security specialisation.',
    howToStart: [
      'Learn Windows, networking basics and AD concepts',
      'Practise troubleshooting methodically (OSI-style)',
      'Add CompTIA A+ knowledge or M365 fundamentals',
      'Handle 2–3 home-lab setups (VMs, NAS, homelab server)',
      'Apply to service-desk/support associate roles',
    ],
    links: [NAUKRI, LINKEDIN_JOBS, NCS],
  },
  {
    id: 'bank-po',
    title: 'Bank Probationary Officer (IBPS / RBI)',
    category: 'Government',
    tagline: 'Officer-grade banking: credit, ops and branch leadership',
    summary:
      'India’s biggest officer-grade banking entry. Two-tier prelims/mains plus interview; the job blends credit appraisal, operations and customer business targets, with a clear scale ladder.',
    dayToDay: [
      'Appraise loans and manage credit portfolios',
      'Run branch operations and compliance',
      'Grow deposits and cross-sell products',
      'Supervise officer/clerk teams',
    ],
    skills: ['Quantitative aptitude', 'Reasoning & puzzles', 'English + banking awareness', 'Descriptive writing', 'Interview & banking GK'],
    tools: ['Core banking software (Finacle etc.)', 'Excel', 'RBI circulars & compliance portals'],
    pay: [
      { level: 'Probationary Officer (Scale I)', range: 'Basic pay ₹48,480 (12th BPS) + DA/HRA — in-hand roughly ₹75k–95k/mo by city' },
      { level: 'Manager (Scale II)', range: 'Basic ₹64,820 + allowances' },
      { level: 'Senior Manager (Scale III)', range: 'Basic ₹85,920 + allowances' },
    ],
    workModes: 'Branch postings across India; transfers are part of the cadre.',
    growth: 'PO → Manager → Senior Manager → AGM/DGM via internal exams and interviews.',
    howToStart: [
      'Graduate with 55–60%+ (check category-wise eligibility)',
      'Clear IBPS PO prelims (quant/reasoning/English speed)',
      'Prepare mains: DI sets, descriptive English, banking awareness',
      'Study RBI functions, NPA and recent banking news for interview',
      'Apply in the annual IBPS/RBI notification cycle',
    ],
    links: [
      { name: 'IBPS official notifications', url: 'https://www.ibps.in/' },
      { name: 'RBI (Grade B pathway)', url: 'https://rbi.org.in/' },
      NCS,
    ],
    relatedTargetId: 'ibps-po',
    relatedTargetLabel: 'IBPS PO',
  },
  {
    id: 'ssc-cgl-officer',
    title: 'SSC CGL Officer (Inspector / ASO / Examiner)',
    category: 'Government',
    tagline: 'Central government posts: customs, income tax, MEA, Railways…',
    summary:
      'One exam, many Group B/C posts with very different work — preventive officers at customs, ASOs in ministries, examiners in taxes. Post preference follows rank and medical/skill tests.',
    dayToDay: [
      'Depends on post: assessments, inspections, file work or field enforcement',
      'Customs preventive officers do frontline enforcement duty',
      'ASOs handle policy files and inter-ministerial coordination',
      'Examiner/appraiser roles check imports/exports documentation',
    ],
    skills: ['Quantitative aptitude (arithmetic + advanced)', 'Reasoning & general intelligence', 'English comprehension', 'General awareness + current affairs', 'Typing speed (data-entry posts)'],
    tools: ['GST/customs systems (role-specific)', 'Excel & e-office', 'Typing: 35 wpm English for DEO'],
    pay: [
      { level: 'Entry — Level 7 posts (Inspector/Examiner/ASO)', range: 'Pay matrix basic ₹44,900 + DA/HRA — in-hand roughly ₹65k–80k/mo by city' },
      { level: 'Level 6 posts', range: 'Basic ₹35,400 + allowances' },
      { level: 'Promotion ladder (Group B gazetted)', range: 'Superintendent/Under Secretary scales per ministry' },
    ],
    workModes: 'Office/field by post; all-India cadres transfer regularly.',
    growth: 'Inspector → Superintendent → Group B gazetted promotions within the department.',
    howToStart: [
      'Graduate in any discipline (check post-wise physical standards)',
      'Master quant + reasoning speed with PYQs (10 years)',
      'Build English (errors, cloze, comprehension) + daily current affairs',
      'Clear Tier 1 (computer-based) then Tier 2 (subject papers)',
      'Prepare typing test if targeting DEO posts',
    ],
    links: [{ name: 'SSC official notifications', url: 'https://ssc.gov.in/' }, NCS],
    relatedTargetId: 'ssc-cgl',
    relatedTargetLabel: 'SSC CGL',
  },
  {
    id: 'govt-teacher',
    title: 'Government School Teacher (KVS / DSSSB)',
    category: 'Government',
    tagline: 'Teaches Classes 1–12 in Kendriya Vidyalayas and state schools',
    summary:
      'The largest permanent teaching intake in India runs through CTET eligibility plus KVS/DSSSB/state exams. Classroom teaching is the job, but pedagogy and continuous assessment are tested as much as subject knowledge.',
    dayToDay: [
      'Teach 6–7 periods daily to one subject/section',
      'Plan lessons, assessments and remedial support',
      'Maintain records, CCE files and parent meetings',
      'Run co-curricular activities and school events',
    ],
    skills: ['Subject depth (Class 1–12)', 'Child development & pedagogy', 'Classroom management', 'Assessment design', 'Communication with parents'],
    tools: ['Smart-class / DIKSHA basics', 'ERP school software', 'MS Office/Videos for lessons'],
    pay: [
      { level: 'PRT (Level 6)', range: 'Basic ₹35,400 + DA/HRA — in-hand roughly ₹65k–85k/mo by city' },
      { level: 'TGT (Level 7)', range: 'Basic ₹44,900 + DA/HRA' },
      { level: 'PGT (Level 8)', range: 'Basic ₹47,600 + DA/HRA' },
    ],
    workModes: 'School hours (typically ~8am–2pm with duties); five-six day weeks vary by state.',
    growth: 'Teacher → Senior Teacher → Head Teacher → Vice Principal → Principal (via promotions/departmental exams).',
    howToStart: [
      'Complete 12th + D.El.Ed (Paper 1) or Graduation + B.Ed (Paper 2)',
      'Clear CTET Paper 1 and/or Paper 2 (60% qualifying)',
      'Watch KVS/DSSSB/state notifications and apply in cycle',
      'Prepare subject + pedagogy for the recruiting exam',
      'Practise demo lessons/interview before final selection',
    ],
    links: [
      { name: 'CBSE CTET official notifications', url: 'https://ctet.nic.in/' },
      { name: 'KVS recruitment', url: 'https://kvsangathan.nic.in/' },
      { name: 'DSSSB (Delhi teacher posts)', url: 'https://dsssb.delhi.gov.in/' },
      NCS,
    ],
    relatedTargetId: 'ctet',
    relatedTargetLabel: 'CTET Teacher',
  },
  {
    id: 'defence-officer',
    title: 'Defence Officer (NDA / CDS / AFCAT)',
    category: 'Government',
    tagline: 'Commissioned officer in Army, Navy or Air Force',
    summary:
      'Officer entry at 12th (NDA) or graduation (CDS/AFCAT), selection through UPSC/SSB testing over five days. The work after training is command, operations and technical responsibility — with structured pay, accommodation and pension routes.',
    dayToDay: [
      'Lead and train troops/soldiers daily',
      'Plan exercises, operations and equipment upkeep',
      'Administer unit logistics and personnel matters',
      'Continuous physical training and professional study',
    ],
    skills: ['Leadership & decision-making under pressure', 'Physical fitness', 'GK & defence awareness', 'English communication', 'Technical aptitude (branch-wise)'],
    tools: ['Radios/communications systems', 'Weapons & simulators (role-wise)', 'MS Office & military software'],
    pay: [
      { level: 'Lieutenant (Level 10)', range: 'Basic ₹56,100 + MSP ₹15,500 + DA/HRA — in-hand roughly ₹85k–1.1L/mo with facilities' },
      { level: 'Captain / Major', range: 'Basic ₹61,300 / ₹69,400 + MSP & allowances' },
      { level: 'Colonel & above', range: 'Basic ₹1,21,200+ (Level 13) + allowances' },
    ],
    workModes: 'Unit-based postings across India; field deployments and exercises are inherent.',
    growth: 'Lieutenant → Captain → Major → Colonel → General officer ranks over a career.',
    howToStart: [
      'Choose entry: NDA after 12th, CDS/AFCAT after graduation',
      'Clear UPSC written (Maths + GAT for NDA; service papers for CDS)',
      'Prepare SSB: screening, psychology, GTO tasks and interview',
      'Meet medical/physical standards notified per entry',
      'Train at IMA/OTA/NDA/AFA/NAA after recommendation',
    ],
    links: [
      { name: 'UPSC notifications (NDA/CDS)', url: 'https://upsc.gov.in/' },
      { name: 'Indian Army careers', url: 'https://www.joinindianarmy.nic.in/' },
      { name: 'AFCAT portal', url: 'https://afcat.cdac.in/' },
    ],
    relatedTargetId: 'cds',
    relatedTargetLabel: 'CDS',
  },
  {
    id: 'railway-alp',
    title: 'Railway ALP / Technician (RRB)',
    category: 'Government',
    tagline: 'Drives trains (ALP) or maintains railway technical systems',
    summary:
      'One of the largest technical intakes in government: Assistant Loco Pilots and Technicians across railway zones. Selection is CBT 1, CBT 2, then CBAT aptitude for ALP, document verification and medicals.',
    dayToDay: [
      'Operate/drive trains safely under loco pilots (ALP path)',
      'Maintain rolling stock and signalling equipment (Technician path)',
      'Follow railway safety procedures and schedules',
      'Log defects and coordinate with station control',
    ],
    skills: ['Class 10–12 maths & science', 'Trade theory (ITI/diploma)', 'Reasoning & aptitude', 'Safety discipline', 'Physical/medical fitness (vision standards)'],
    tools: ['Locomotive controls & simulators', 'Workshop tools (trade-wise)', 'Railway signalling systems'],
    pay: [
      { level: 'ALP (Level 2)', range: 'Basic ₹19,900 + DA/HRA/running allowances — in-hand roughly ₹45k–60k/mo' },
      { level: 'Technician (Level 5)', range: 'Basic ₹29,200 + DA/HRA — in-hand roughly ₹60k–80k/mo' },
      { level: 'Senior Technician / Chargeman', range: 'Higher pay-matrix levels with promotions' },
    ],
    workModes: 'Depot/shed and running duties; shifts and night duties are normal for ALP.',
    growth: 'ALP → Loco Pilot → Senior Loco Pilot; Technician → Senior Technician → Chargeman.',
    howToStart: [
      'Complete Class 10 + ITI/diploma (trade as per CEN) or B.E. for ALP',
      'Clear RRB CBT 1 (maths, reasoning, science, GK)',
      'Clear CBT 2 including your trade subject',
      'Qualify CBAT aptitude test (ALP) and medical standards',
      'Complete document verification in your zone',
    ],
    links: [{ name: 'RRB official CEN notifications', url: 'https://www.rrbcdg.gov.in/' }, NCS],
    relatedTargetId: 'rrb-alp',
    relatedTargetLabel: 'RRB ALP / Technician',
  },
  {
    id: 'data-engineer',
    title: 'Data Engineer',
    category: 'Data & AI',
    tagline: 'Builds the pipelines and warehouses everyone else queries',
    summary:
      'The platform role behind analytics and ML: ingestion, transformation, warehousing and data quality. SQL depth plus Airflow/dbt and one warehouse (Snowflake/BigQuery) is the employable core; Spark adds scale credibility.',
    dayToDay: [
      'Design ELT pipelines from APIs, events and databases',
      'Model warehouse tables analysts and scientists trust',
      'Monitor freshness, volume and quality SLAs',
      'Partner with analytics engineers on dbt models',
    ],
    skills: ['Advanced SQL & dimensional modelling', 'Python for pipelines', 'Airflow / dbt', 'Spark basics', 'Warehouse internals (Snowflake/BigQuery)'],
    tools: ['Apache Airflow', 'dbt', 'Snowflake/BigQuery', 'Spark', 'Kafka basics'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹6–11 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹14–30 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹30–60 LPA' },
    ],
    workModes: 'Hybrid/remote common.',
    growth: 'Data Engineer → Senior DE → Staff DE / Analytics Platform lead, or into ML platform roles.',
    howToStart: [
      'Master advanced SQL and dimensional modelling',
      'Build Python ingestion from APIs/files with retries',
      'Learn Airflow + dbt with scheduled, tested pipelines',
      'Add Spark or a warehouse (Snowflake free tier) hands-on',
      'Ship one end-to-end pipeline capstone with tests',
    ],
    links: [NAUKRI, LINKEDIN_JOBS, { name: 'dbt Learn & docs (free)', url: 'https://docs.getdbt.com/' }],
    relatedTargetId: 'data-engineer',
    relatedTargetLabel: 'Data Engineer',
  },
  {
    id: 'sre',
    title: 'Site Reliability Engineer (SRE)',
    category: 'Security & Cloud',
    tagline: 'Owns uptime with code: SLOs, automation and incident response',
    summary:
      'SRE is the reliability-engineering sibling of DevOps: error budgets, observability and toil-killing automation. Product firms pay a premium; the interview is systems + on-call scenario heavy.',
    dayToDay: [
      'Define SLOs and guard reliability with error budgets',
      'Automate toil: deployments, rollbacks, scaling',
      'Join incidents and run blameless postmortems',
      'Capacity-plan migrations and traffic spikes',
    ],
    skills: ['Linux & networking depth', 'Kubernetes & cloud operations', 'CI/CD ownership', 'Observability (metrics/logs/traces)', 'Python/Go scripting'],
    tools: ['Kubernetes', 'Prometheus/Grafana', 'Terraform', 'PagerDuty-style alerting', 'GitHub Actions'],
    pay: [
      { level: 'Entry (1–3 yrs)', range: '₹7–12 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹16–32 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹35–70 LPA' },
    ],
    workModes: 'On-call rotations; hybrid/remote common in product firms.',
    growth: 'SRE → Senior SRE → Staff SRE / Reliability leadership.',
    howToStart: [
      'Get Linux + networking fundamentals interview-strong',
      'Run production-like Docker/Kubernetes workloads yourself',
      'Automate a full deploy pipeline with GitHub Actions',
      'Learn Prometheus/Grafana and write alert rules',
      'Practise incident scenarios (postmortem writing)',
    ],
    links: [NAUKRI, LINKEDIN_JOBS, { name: 'Kubernetes docs & CKAD path', url: 'https://kubernetes.io/docs/home/' }],
    relatedTargetId: 'devops-engineer',
    relatedTargetLabel: 'DevOps Engineer',
  },
  {
    id: 'genai-engineer',
    title: 'AI Engineer (GenAI / LLM)',
    category: 'Data & AI',
    tagline: 'Ships LLM features: RAG, agents, evals and cost control',
    summary:
      'The fastest-growing engineering niche since 2023: building products on LLM APIs — retrieval, tool-use, evaluation and guardrails on top of strong backend fundamentals. Employers test Python/API skills more than model theory.',
    dayToDay: [
      'Build RAG pipelines over company data',
      'Design prompts, tool calls and agent flows',
      'Evaluate quality with golden sets and judges',
      'Control latency, tokens and failure modes in prod',
    ],
    skills: ['Python & API engineering', 'LLM APIs (OpenAI/Anthropic/open models)', 'RAG & embeddings/vector search', 'Evaluation & guardrails', 'Basic ML fine-tuning awareness', 'Probability & vectors intuition'],
    tools: ['OpenAI/Claude APIs', 'LangChain/LlamaIndex basics', 'pgvector/Pinecone', 'FastAPI', 'Streamlit/Gradio for demos'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹8–14 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹18–38 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹40–80 LPA+' },
    ],
    workModes: 'Remote/hybrid very common.',
    growth: 'AI Engineer → Senior AI Engineer / AI Platform, or into applied research engineering.',
    howToStart: [
      'Become a solid Python/API developer first',
      'Learn embeddings, chunking and vector search',
      'Ship a RAG app with evaluation metrics attached',
      'Add agents/tool-calling and cost tracking',
      'Publish demos + a write-up of trade-offs',
    ],
    links: [NAUKRI, LINKEDIN_JOBS, { name: 'Hugging Face Learn (free)', url: 'https://huggingface.co/learn' }],
    relatedTargetId: 'ai-ml',
    relatedTargetLabel: 'AI/ML',
  },
  {
    id: 'salesforce-developer',
    title: 'Salesforce Developer',
    category: 'Software & IT',
    tagline: 'Customises the CRM the whole sales org runs on',
    summary:
      'Indian IT services run some of the world’s largest Salesforce practices. The work is Apex/LWC development plus declarative automation and sharing/security design, customised per client industry.',
    dayToDay: [
      'Build Apex services and Lightning components',
      'Automate approvals and lead routing with Flows',
      'Design sharing and security for sales teams',
      'Integrate billing/marketing systems via APIs',
    ],
    skills: ['Apex & SOQL', 'Lightning Web Components', 'Flows & automation', 'Sharing/security model', 'Salesforce DX & deployments'],
    tools: ['Salesforce Orgs (Dev/Scratch)', 'VS Code + Salesforce CLI', 'Trailhead', 'Git (SFDX)'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹5–9 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹12–24 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹25–50 LPA' },
    ],
    workModes: 'Hybrid; client-facing roles in services firms.',
    growth: 'Developer → Senior Developer → Technical Architect (CTA track).',
    howToStart: [
      'Complete Trailhead Admin + Apex/LWC trails (free)',
      'Build a portfolio org: custom objects, flows, LWC app',
      'Clear Platform Developer I',
      'Learn SFDX deployments and CI basics',
      'Apply to Salesforce practice fresher pools in services firms',
    ],
    certifications: [{ name: 'Salesforce Platform Developer I', url: 'https://www.salesforce.com/in/certifications/' }],
    links: [NAUKRI, LINKEDIN_JOBS, { name: 'Trailhead (free learning)', url: 'https://trailhead.salesforce.com/' }],
    relatedTargetId: 'salesforce-developer',
    relatedTargetLabel: 'Salesforce Developer',
  },
  {
    id: 'servicenow-developer',
    title: 'ServiceNow Developer',
    category: 'Software & IT',
    tagline: 'Customises the ITSM platform enterprises run IT on',
    summary:
      'ServiceNow powers helpdesks and workflows at most large enterprises; services firms staff big practices for it. CSA certification plus a personal developer instance is the recognised entry ticket.',
    dayToDay: [
      'Configure forms, workflows and approval chains',
      'Write client scripts and business rules in JavaScript',
      'Automate catalog requests with Flow Designer',
      'Integrate monitoring/other systems via REST',
    ],
    skills: ['ITSM processes (incident/change/problem)', 'JavaScript (client + server)', 'Tables & data modelling', 'Flow Designer', 'REST integrations'],
    tools: ['ServiceNow PDI', 'Flow Designer', 'JavaScript/Glide APIs', 'Git (store apps)'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹5–9 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹12–26 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹28–55 LPA' },
    ],
    workModes: 'Hybrid; global delivery centres common.',
    growth: 'Developer → Senior Developer → Implementation Specialist/Architect.',
    howToStart: [
      'Claim a free Personal Developer Instance',
      'Learn ITSM concepts: incident, problem, change, catalog',
      'Master forms, client scripts, business rules, flows',
      'Clear CSA (Certified System Administrator)',
      'Build 2 apps on your PDI (clone-worthy portfolio)',
    ],
    certifications: [{ name: 'ServiceNow CSA', url: 'https://www.servicenow.com/certification/' }],
    links: [NAUKRI, LINKEDIN_JOBS, { name: 'ServiceNow Developer portal (free PDI)', url: 'https://developer.servicenow.com/' }],
    relatedTargetId: 'servicenow-developer',
    relatedTargetLabel: 'ServiceNow Developer',
  },
  {
    id: 'embedded-engineer',
    title: 'Embedded Systems Engineer',
    category: 'Software & IT',
    tagline: 'Programs the chips inside devices and vehicles',
    summary:
      'Firmware work for automobiles, industrial and consumer devices, mostly in Bangalore/Pune/Hyderabad engineering centres. C/C++ depth, microcontrollers and protocols (I2C, SPI, CAN, UART) are the core toolkit.',
    dayToDay: [
      'Write C/C++ firmware for microcontrollers/SoCs',
      'Bring up boards and debug with JTAG/oscilloscopes',
      'Implement communication protocols and drivers',
      'Test on hardware-in-loop rigs with QA teams',
    ],
    skills: ['C/C++ for embedded', 'Microcontrollers (ARM etc.)', 'RTOS concepts', 'Protocols: I2C, SPI, UART, CAN', 'Debugging on hardware'],
    tools: ['Keil/IAR/ESP-IDF', 'Git', 'JTAG debuggers', 'Oscilloscope/logic analyser', 'Python for test automation'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹4–8 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹10–22 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹24–45 LPA' },
    ],
    workModes: 'Mostly onsite/hybrid (hardware labs).',
    growth: 'Embedded Engineer → Senior/Lead → Systems Architect.',
    howToStart: [
      'Master C deeply, then one MCU family (ESP32/STM32)',
      'Build 2 hardware projects (sensors + a protocol, OTA update)',
      'Learn one RTOS (FreeRTOS) with hands-on tasks',
      'Understand CAN/UART/I2C/SPI by implementing drivers',
      'Apply to automotive/industrial embedded fresher pools',
    ],
    links: [NAUKRI, LINKEDIN_JOBS],
  },
  {
    id: 'dba',
    title: 'Database Administrator (DBA)',
    category: 'Software & IT',
    tagline: 'Keeps production databases fast, backed-up and secure',
    summary:
      'Oracle/MySQL/PostgreSQL DBAs run the databases banks and enterprises cannot afford to lose. Cloud DB services (RDS/Aurora) changed the job toward automation and performance tuning, not just backups.',
    dayToDay: [
      'Manage backups, HA/replication and patching',
      'Tune slow queries and index strategies with developers',
      'Plan upgrades and migrations to cloud databases',
      'Monitor capacity, wait events and locks',
    ],
    skills: ['SQL & query tuning', 'Backup/recovery (RMAN/Barman-style)', 'HA: replication, clustering', 'Linux essentials', 'Cloud DB services (RDS/Aurora)'],
    tools: ['Oracle/MySQL/PostgreSQL', 'RMAN', 'Prometheus/Grafana', 'Terraform basics'],
    pay: [
      { level: 'Fresher (0–2 yrs)', range: '₹4–8 LPA' },
      { level: 'Mid (3–6 yrs)', range: '₹10–22 LPA' },
      { level: 'Senior (7+ yrs)', range: '₹22–42 LPA' },
    ],
    workModes: 'Hybrid; production-support rotations in services firms.',
    growth: 'DBA → Senior DBA → Database Architect / Data Platform Engineer.',
    howToStart: [
      'Master SQL and one engine deeply (PostgreSQL is free to learn on)',
      'Practise backup/restore, replication and index tuning labs',
      'Learn Linux basics for server administration',
      'Add a cloud DB cert (AWS Database Specialty path/AZ-104 data parts)',
      'Target DBA/support fresher roles in services & banking IT',
    ],
    links: [NAUKRI, LINKEDIN_JOBS],
  },
  {
    id: 'sap-consultant',
    title: 'SAP Consultant (S/4HANA)',
    category: 'Business & Finance',
    tagline: 'Implements and supports enterprise ERP for large clients',
    summary:
      'Indian IT services run enormous SAP practices. Consultants specialise in one module (FI, CO, MM, SD, HCM) end-to-end: configuration, data migration, testing and go-live support for manufacturing/banking clients.',
    dayToDay: [
      'Gather requirements and map business processes',
      'Configure the chosen module (customising)',
      'Lead testing, data migration and cutover',
      'Support go-live and handle change requests',
    ],
    skills: ['One module deep (FI/CO/MM/SD/HCM)', 'SAP GUI & S/4HANA basics', 'Business process knowledge', 'ABAP basics/understanding', 'Client communication'],
    tools: ['SAP S/4HANA', 'SAP GUI', 'Solution Manager/Cloud ALM basics', 'Excel for migration templates'],
    pay: [
      { level: 'Fresher / Associate (0–2 yrs)', range: '₹5–9 LPA' },
      { level: 'Mid consultant (3–6 yrs)', range: '₹12–28 LPA' },
      { level: 'Senior consultant (7+ yrs)', range: '₹30–60 LPA' },
    ],
    workModes: 'Client-site heavy in services firms; hybrid varies.',
    growth: 'Consultant → Senior Consultant → Solution/Module Architect or Delivery Manager.',
    howToStart: [
      'Pick one module matching your degree (e.g. FI for commerce, MM for SCM)',
      'Learn core business processes before screens',
      'Complete SAP Learning journeys for the module (learning.sap.com)',
      'Practise end-to-end scenarios (order-to-cash, procure-to-pay)',
      'Target SAP practice fresher/associate pools in services firms',
    ],
    links: [NAUKRI, LINKEDIN_JOBS, { name: 'SAP Learning (official)', url: 'https://learning.sap.com/' }],
  },
];

/** What the person physically works with, and what the work feels like day to day. */
const WORK: Record<string, { workWith: string[]; workStyle: string }> = {
  sde: {
    workWith: ['Large production codebases', 'Servers, logs & monitoring dashboards', 'Bug reports from users and QA', 'Design docs & RFCs', 'Staging environments'],
    workStyle:
      'Desk-based deep-focus coding balanced with code reviews and team discussions. Pace follows release cycles; deadlines are real but rarely same-day. Mostly collaborative, with solo ownership of features.',
  },
  'fullstack-developer': {
    workWith: ['Browser devtools & Figma designs', 'REST APIs & databases', 'Deployment pipelines', 'User feedback & product analytics'],
    workStyle:
      'Varied days: UI work in the morning, APIs and databases later. Small teams expect you to unblock yourself — lots of context switching between frontend and backend, very little waiting on others.',
  },
  'data-analyst': {
    workWith: ['SQL databases & data warehouses', 'Messy Excel/CSV exports', 'Dashboards stakeholders open daily', 'Business teams in review meetings'],
    workStyle:
      'Desk-based and deadline-driven by reporting cycles. Communication is half the job: asking the right question, agreeing definitions, and explaining answers clearly under time pressure.',
  },
  'data-scientist': {
    workWith: ['Training datasets & feature pipelines', 'Jupyter notebooks & experiment trackers', 'Metrics dashboards & A/B-test results', 'Product managers with hypotheses'],
    workStyle:
      'Research-paced: long analysis blocks punctuated by stakeholder reviews. High ambiguity — problems arrive vague and you define the measurable version before modelling.',
  },
  'ml-engineer': {
    workWith: ['Model artifacts & inference servers', 'Data pipelines & feature stores', 'GPU/cloud compute budgets', 'APIs serving live user traffic'],
    workStyle:
      'Engineering-paced with an on-call flavour: models in production must stay accurate and fast. Mix of experiment support and hard platform deadlines.',
  },
  'cybersecurity-analyst': {
    workWith: ['SIEM dashboards & alert queues', 'Servers, endpoints & network traffic', 'Threat-intelligence feeds', 'Incident tickets — sometimes at odd hours'],
    workStyle:
      'Watch-and-respond work: monitoring screens, shift rotations in SOCs, sudden incident pressure. Methodical documentation of every action is constant.',
  },
  'cloud-engineer': {
    workWith: ['Cloud consoles & Terraform code', 'Identity policies & VPC/network designs', 'Cost & usage reports', 'Application teams requesting environments'],
    workStyle:
      'Desk-based operations with planned change windows; incident days are reactive. Automation-first culture — anything done twice gets scripted.',
  },
  'devops-engineer': {
    workWith: ['CI/CD pipeline definitions', 'Kubernetes clusters & cloud accounts', 'Infrastructure code (Terraform)', 'Pager alerts & uptime dashboards'],
    workStyle:
      'On-call rotations are normal. A blend of planned automation projects and reactive incident firefighting; success is measured in reliability numbers.',
  },
  'network-engineer': {
    workWith: ['Switches, routers & firewalls', 'Server racks, cabling & data-centre floors', 'Packet captures & network maps', 'Hardware vendor support cases'],
    workStyle:
      'The most hands-on IT role: partly desk-based monitoring/configuration, partly physical — racks, cabling and site visits to branches. Troubleshooting under outage pressure is routine.',
  },
  'qa-engineer': {
    workWith: ['Test environments & pre-release builds', 'Bug reports in Jira', 'Automated test suites', 'Product specs & acceptance criteria'],
    workStyle:
      'Detail-obsessed desk work. Pressure peaks near release dates; automation engineers work in a code-review culture much like development teams.',
  },
  'mobile-developer': {
    workWith: ['Physical phones & emulators across OS versions', 'App-store consoles & crash reports', 'Design files & backend APIs', 'Beta testers & store reviewers'],
    workStyle:
      'Project-based with store-release deadlines. Frequent device/OS compatibility surprises; close collaboration with design and backend teams.',
  },
  'ui-ux-designer': {
    workWith: ['User interviews & research notes', 'Figma files & design systems', 'Analytics funnels & usability tests', 'Engineers in handoff sessions'],
    workStyle:
      'Workshops, critiques and solo design blocks. Deadlines follow product sprints; feedback loops are constant and your work is publicly reviewed.',
  },
  'product-manager': {
    workWith: ['User research & analytics dashboards', 'Roadmaps & product requirement docs', 'Engineering/design stand-ups', 'Sales, support & leadership escalations'],
    workStyle:
      'Meeting-heavy communication role: success is measured in shipped outcomes, not hours. Context-switching all day between data, people and delivery.',
  },
  'business-analyst': {
    workWith: ['Requirement workshops & process maps', 'Legacy system screens & production data', 'UAT testing & defect logs', 'Client stakeholders & vendor teams'],
    workStyle:
      'Client-site and meeting heavy. Documentation precision matters more than speed; learning the client’s domain vocabulary is daily work.',
  },
  'digital-marketer': {
    workWith: ['Ad managers & live campaign budgets', 'Landing pages & content calendars', 'GA4 / Search Console dashboards', 'Designers, copywriters & influencers'],
    workStyle:
      'Fast feedback loops: performance reviewed daily, budgets moved weekly. Creative and analytical in equal measure; campaign launches are deadline spikes.',
  },
  'project-manager': {
    workWith: ['Project plans, Gantt charts & budgets', 'Risk & issue registers', 'Steering-committee reviews', 'Vendor contracts & delivery timelines'],
    workStyle:
      'Coordination-heavy desk work with constant stakeholder management. Escalations spike near milestones; travel to client sites is common in services firms.',
  },
  'finance-analyst': {
    workWith: ['Financial statements & annual reports', 'Excel models & market terminals', 'Earnings calls & RBI/SEBI updates', 'Investment-committee decks'],
    workStyle:
      'Desk-based with deadline spikes at results and quarter-end. Accuracy-obsessed culture; market hours shape the daily rhythm.',
  },
  'it-support-engineer': {
    workWith: ['Office laptops, printers & network drops', 'Ticketing queues (ServiceNow/Jira)', 'User accounts in Active Directory', 'Live remote-support sessions'],
    workStyle:
      'Reactive, people-facing work: users arrive with urgent blockers and you fix them while they watch. Physical presence needed for hardware; patience is a core skill.',
  },
  'bank-po': {
    workWith: ['Core banking software (Finacle etc.)', 'Loan files & credit documentation', 'Cash, vaults & branch security', 'Customers, audit teams & RBI circulars'],
    workStyle:
      'Branch-based, customer-facing banking. Business targets for deposits and loans run alongside strict RBI compliance; transfers every few years are normal cadre life.',
  },
  'ssc-cgl-officer': {
    workWith: ['Customs/excise documentation & cargo examination', 'Ministry files & e-office systems', 'GST returns & assessment records', 'Field inspections (preventive posts)'],
    workStyle:
      'Varies sharply by post: preventive officers do field enforcement and seizures; ASOs do policy file work in Delhi ministries. Procedure and punctuality dominate daily life.',
  },
  'govt-teacher': {
    workWith: ['Blackboards & smart classes', 'NCERT textbooks & workbooks', 'Student notebooks, tests & CCE records', 'Parents at PTMs'],
    workStyle:
      'Fixed school hours with periods, registers and exam duties. Public-facing and schedule-driven; holidays follow the academic calendar, transfers follow cadre rules.',
  },
  'defence-officer': {
    workWith: ['Troops and junior leaders', 'Weapons, vehicles & unit equipment', 'Field exercises & firing ranges', 'Military paperwork, courts of inquiry if needed'],
    workStyle:
      'Uniformed, disciplined and posting-based. Physical training is daily; field deployments and exercises punctuate staff/office tenures. Command responsibility is constant.',
  },
  'railway-alp': {
    workWith: ['Locomotives & running gear', 'Signalling and safety systems', 'Depot sheds and workshop machinery', 'Control-room instructions'],
    workStyle:
      'Shift and running duties with strict safety discipline — especially for ALP. Technician work is depot/workshop-based with planned maintenance windows.',
  },
  'data-engineer': {
    workWith: ['Source APIs, event streams & raw files', 'Airflow DAGs & dbt models', 'Warehouse tables & data-quality checks', 'Analysts and scientists as customers'],
    workStyle:
      'Desk-based pipeline work with on-call flavour when loads break. Success is invisible when it works; failures are very visible to every dashboard user.',
  },
  sre: {
    workWith: ['Production Kubernetes clusters', 'SLO dashboards & alert queues', 'Postmortem documents & error budgets', 'On-call rotations with product teams'],
    workStyle:
      'Pager-carrying reliability work: planned automation projects plus reactive incidents. Product firms expect blameless postmortems and measurable toil reduction.',
  },
  'genai-engineer': {
    workWith: ['LLM APIs & model endpoints', 'Vector databases & document corpora', 'Evaluation sets & golden answers', 'Token/latency dashboards'],
    workStyle:
      'Fast-moving product engineering: experiments daily, production guardrails always. Closest cousin is backend engineering with model-quality metrics attached.',
  },
  'salesforce-developer': {
    workWith: ['Salesforce orgs & sandbox environments', 'Apex classes & Lightning components', 'Sales reps’ flows and approval chains', 'Integration endpoints (billing, marketing)'],
    workStyle:
      'Client-focused customisation work in sprints. Much time goes to configuration and data-model design, not just code; release windows drive deadlines.',
  },
  'servicenow-developer': {
    workWith: ['ServiceNow instances & update sets', 'Incident/change forms and catalogs', 'Flow Designer workflows', 'Business-rule scripts in JavaScript'],
    workStyle:
      'Platform-administration work inside large enterprises: tickets, enhancements and releases. Process knowledge (ITIL) matters as much as scripting.',
  },
  'embedded-engineer': {
    workWith: ['Development boards & chips (STM32/ESP32)', 'JTAG debuggers, oscilloscopes & logic analysers', 'Firmware codebases in C/C++', 'Hardware test rigs'],
    workStyle:
      'Lab-based work: half desk (code), half bench (bring-up and debugging on real hardware). Release cycles tie to device launches; some travel to manufacturing sites.',
  },
  dba: {
    workWith: ['Production database servers (Oracle/PostgreSQL/MySQL)', 'Backup catalogs & replication topologies', 'Slow-query logs & wait-event dashboards', 'Developer teams hitting performance walls'],
    workStyle:
      'Guardianship work: mostly planned maintenance windows, occasionally urgent restore/outage nights. Precision and change discipline dominate; errors are expensive.',
  },
  'sap-consultant': {
    workWith: ['SAP S/4HANA GUI & configuration screens', 'Business process documents (BPs)', 'Data-migration templates (Excel/LSMW-style)', 'Client workshops & UAT defect logs'],
    workStyle:
      'Consulting rhythm: workshops, configuration sprints, testing cycles and go-live support. Client-site presence and travel are common in services firms.',
  },
};

export const JOBS: JobProfile[] = RAW_JOBS.map((j) => ({
  ...j,
  workWith: WORK[j.id]?.workWith ?? [],
  workStyle: WORK[j.id]?.workStyle ?? '',
}));
