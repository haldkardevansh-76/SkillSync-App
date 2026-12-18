import type { Topic } from '../lib/types';

/**
 * Curated, well-known YouTube channels per topic/chapter so a learner
 * can start with a single familiar channel instead of searching around.
 * Keys match the exact topic names in `catalogue.ts`.
 */
export interface Channel {
  name: string;
  url: string;
  note?: string;
}

const KHA: Channel = { name: 'Khan Academy', url: 'https://www.youtube.com/user/KhanAcademy' };
const FCF: Channel = { name: 'freeCodeCamp', url: 'https://www.youtube.com/@freecodecamp' };
const NEETCODE: Channel = { name: 'NeetCode', url: 'https://www.youtube.com/@NeetCode' };
const ABDUL: Channel = { name: 'Abdul Bari (DSA)', url: 'https://www.youtube.com/@abdulbari' };
const STRIVER: Channel = { name: 'Striver CSE (CodeStorm)', url: 'https://www.youtube.com/@takeuforward' };
const ADITYA: Channel = { name: 'Aditya Verma (CP)', url: 'https://www.youtube.com/@AdityaVerma' };
const NESO: Channel = { name: 'Neso Academy', url: 'https://www.youtube.com/@NesoAcademy' };
const GATE: Channel = { name: 'Gate Smashers', url: 'https://www.youtube.com/@GateSmashers' };
const CSGURU: Channel = { name: 'CS GURU', url: 'https://www.youtube.com/@CSGURU' };
const UNAC: Channel = { name: 'Unacademy', url: 'https://www.youtube.com/@unacademy' };
const PW: Channel = { name: 'Physics Wallah', url: 'https://www.youtube.com/@PhysicsWallah' };
const CHEM: Channel = { name: 'Chemistry Wallah', url: 'https://www.youtube.com/@ChemistryWallah' };
const STATQUEST: Channel = { name: 'StatQuest', url: 'https://www.youtube.com/@statquest' };
const ANALYST: Channel = { name: 'Alex The Analyst', url: 'https://www.youtube.com/@AlexTheAnalyst' };
const KEITH: Channel = { name: 'Keith Tenkate', url: 'https://www.youtube.com/@KeithTenkate' };
const KEVIN: Channel = { name: 'Kevin Stratvert (Power BI)', url: 'https://www.youtube.com/@KevinStratvert' };
const CUBE: Channel = { name: 'Guy in a Cube', url: 'https://www.youtube.com/@GuyInACube' };
const SQLBI: Channel = { name: 'SQLBI', url: 'https://www.youtube.com/@SQLBI' };
const COREY: Channel = { name: 'Corey Schafer (Python)', url: 'https://www.youtube.com/@coreyschafer' };
const TIM: Channel = { name: 'Tech With Tim', url: 'https://www.youtube.com/@TechWithTim' };
const TRAV: Channel = { name: 'Traversy Media', url: 'https://www.youtube.com/@TraversyMedia' };
const NINJA: Channel = { name: 'The Net Ninja', url: 'https://www.youtube.com/@thenetninja' };
const FIRESHIP: Channel = { name: 'Fireship', url: 'https://www.youtube.com/@fireship' };
const B3B1: Channel = { name: '3Blue1Brown', url: 'https://www.youtube.com/@3blue1brown' };
const KARP: Channel = { name: 'Andrej Karpathy', url: 'https://www.youtube.com/@AndrejKarpathy' };
const FASTAI: Channel = { name: 'fast.ai', url: 'https://www.youtube.com/@fastai' };
const DLAI: Channel = { name: 'DeepLearning.AI', url: 'https://www.youtube.com/@DeepLearningAI' };
const NCHUCK: Channel = { name: 'NetworkChuck', url: 'https://www.youtube.com/@NetworkChuck' };
const TRYHM: Channel = { name: 'TryHackMe', url: 'https://www.youtube.com/@TryHackMe' };
const PORTSWIG: Channel = { name: 'PortSwigger Academy', url: 'https://www.youtube.com/@PortSwigger' };
const HTH: Channel = { name: 'Hack The Box', url: 'https://www.youtube.com/@HackTheBox' };
const MIT: Channel = { name: 'CS50 (Harvard / MIT)', url: 'https://www.youtube.com/user/MITOpenCourseWare' };
const EXCELIS: Channel = { name: 'ExcelIsFun', url: 'https://www.youtube.com/@ExcelIsFun' };
const ADDA: Channel = { name: 'Adda247 (SSC/RRB)', url: 'https://www.youtube.com/@adda247' };
const BANKERS: Channel = { name: 'Bankers Adda (IBPS)', url: 'https://www.youtube.com/@BankersAdda' };
const TESTBOOK: Channel = { name: 'Testbook', url: 'https://www.youtube.com/@testbook' };
const STUDYIQ: Channel = { name: 'Study IQ (UPSC)', url: 'https://www.youtube.com/@StudyIQ' };
const VAJIRAM: Channel = { name: 'Vajiram & Ravi', url: 'https://www.youtube.com/@VajiramandRavi' };
const LUCY: Channel = { name: 'English with Lucy', url: 'https://www.youtube.com/@EnglishwithLucy' };
const BBC: Channel = { name: 'BBC Learning English', url: 'https://www.youtube.com/user/bbclearningenglish' };
const SNOW: Channel = { name: 'ServiceNow (official)', url: 'https://www.youtube.com/@servicenow' };

export const YOUTUBE: Record<string, Channel[]> = {
  /* class 12 · science */
  'Physics · full syllabus': [KHA, PW, UNAC, GATE],
  'Chemistry · physical, organic, inorganic': [KHA, CHEM, UNAC],
  'Maths · calculus, algebra, vectors': [KHA, PW, UNAC],
  'English · core course': [LUCY, BBC],
  'Board paper practice · 5 years + sample': [UNAC, KHA],
  'Entrance prep · JEE / NEET selected chapters': [PW, UNAC, KHA],

  /* class 12 · commerce */
  'Accountancy · partnership, company accounts': [UNAC, KHA],
  'Economics · micro, macro, Indian economy': [KHA, UNAC],
  'Business Studies · management, marketing': [UNAC],
  'Applied Maths / Maths': [KHA, UNAC],
  'Board papers · 5 years + sample': [UNAC, KHA],

  /* btech */
  'DSA · arrays to graphs': [ABDUL, NEETCODE, STRIVER],
  'DBMS · normalisation, SQL, transactions': [NESO, GATE, CSGURU],
  'Operating Systems · processes, memory, scheduling': [NESO, GATE, CSGURU],
  'Computer Networks · layers, TCP/IP, routing': [NESO, GATE, NCHUCK],
  'OOP · classes, inheritance, polymorphism': [MIT, KHA, NINJA],
  'Discrete Maths / probability': [KHA, NESO, GATE],
  'Lab records & assignments': [NESO, FCF],
  'Previous papers · timed': [GATE, UNAC],

  /* gate */
  'Algorithms & data structures': [ABDUL, NEETCODE, STRIVER, ADITYA],
  'Operating Systems': [NESO, GATE, CSGURU],
  'DBMS': [NESO, GATE, CSGURU],
  'Computer Networks': [NESO, GATE, NCHUCK],
  'Theory of Computation': [NESO, GATE],
  'Compiler Design': [NESO, GATE],
  'Digital Logic': [NESO, GATE],
  'Computer Organisation & Architecture': [NESO, GATE],
  'Engineering Maths & aptitude': [KHA, GATE, STATQUEST],
  'Full-length mocks & error log': [GATE, UNAC],

  /* placement */
  'DSA patterns · arrays, strings, trees, graphs, DP': [NEETCODE, STRIVER, ABDUL, ADITYA],
  'DBMS & SQL': [NESO, GATE, SQLBI],
  'OOP & one language in depth': [MIT, NINJA, FIRESHIP],
  'Projects · make two explainable': [FCF, TRAV, NINJA],
  'Mock interviews · 1 per week': [NEETCODE, STRIVER],
  'Resume, GitHub, LinkedIn cleanup': [FIRESHIP, FCF],

  /* aptitude */
  'Quantitative aptitude · arithmetic': [KHA, STATQUEST, ADDA],
  'Logical reasoning · series, puzzles, seating': [ADDA, TESTBOOK],
  'Verbal · grammar, reading, para jumbles': [LUCY, BBC],
  'Data interpretation · tables, charts': [ANALYST, KEITH],
  'Timed sectional sets': [ADDA, TESTBOOK],

  /* ssc cgl */
  'Quantitative aptitude · arithmetic + advanced maths': [ADDA, KHA],
  'General intelligence & reasoning': [ADDA, TESTBOOK],
  'English comprehension': [LUCY, BBC, ADDA],
  'General awareness': [ADDA, UNAC],
  'Current affairs · monthly': [ADDA, UNAC],
  'Previous-year papers · 10 years': [ADDA, TESTBOOK],
  'Full mocks + error log': [ADDA, TESTBOOK],

  /* ssc chsl */
  'Quantitative aptitude': [ADDA, KHA],
  'Reasoning': [ADDA, TESTBOOK],
  'English': [LUCY, BBC],
  'Typing test · 35 wpm': [ADDA],
  'Previous papers + mocks': [ADDA, TESTBOOK],

  /* ibps */
  'Quantitative aptitude · arithmetic + DI': [BANKERS, ADDA],
  'Reasoning ability · puzzles, seating, syllogism': [BANKERS, ADDA],
  'English language': [LUCY, BBC, BANKERS],
  'Banking & general awareness': [BANKERS, ADDA],
  'Data interpretation drills': [ANALYST, BANKERS],
  'Full mocks with sectional timing': [BANKERS, ADDA],
  'Interview & banking current affairs': [BANKERS, ADDA],

  /* rrb */
  'Mathematics': [ADDA, KHA],
  'Current affairs': [ADDA, UNAC],

  /* upsc */
  'Polity & governance': [STUDYIQ, VAJIRAM],
  'Modern & ancient history': [STUDYIQ, VAJIRAM],
  'Geography': [STUDYIQ, VAJIRAM],
  'Indian economy': [STUDYIQ, KHA],
  'Environment & ecology': [STUDYIQ, VAJIRAM],
  'CSAT · qualifying paper': [ADDA, TESTBOOK],
  'Mocks + revision cycles': [STUDYIQ, VAJIRAM],

  /* data analyst */
  'Excel · formulas, lookups, pivot tables': [EXCELIS, KEVIN],
  'SQL · SELECT to joins and GROUP BY': [ANALYST, KEITH, SQLBI],
  'Power BI · model, visuals, DAX basics': [KEVIN, CUBE, SQLBI],
  'Statistics · averages, distributions, significance': [STATQUEST, KHA],
  'Python · syntax, functions, files': [FCF, COREY, TIM],
  'Pandas · cleaning and grouping': [KEITH, ANALYST],
  'Dashboard project · one real dataset': [ANALYST, KEITH, KEVIN],
  'Explaining findings · 5-slide story': [ANALYST, KEVIN],

  /* sde */
  'DSA · patterns and problem sets': [NEETCODE, STRIVER, ABDUL, ADITYA],
  'OOP + one language in depth': [MIT, NINJA, FIRESHIP],
  'System design basics': [STRIVER, NEETCODE],
  'Two shippable projects': [FCF, TRAV, NINJA],
  'Mock interviews & resume': [NEETCODE, STRIVER],

  /* fullstack */
  'HTML & CSS · layout, responsive, accessibility': [TRAV, NINJA, FCF],
  'JavaScript · language and DOM': [TRAV, FCF, FIRESHIP, NINJA],
  'React · components, state, effects': [NINJA, TRAV, FCF],
  'Node.js & Express · REST APIs': [NINJA, FCF, TRAV],
  'SQL & database design': [ANALYST, KEITH, SQLBI],
  'Git, deployment & environment variables': [FCF, FIRESHIP, NINJA],
  'Auth, APIs and error handling': [FCF, NINJA, FIRESHIP],
  'One full-stack portfolio project': [TRAV, NINJA, FCF],

  /* ai-ml */
  'Python for data work': [FCF, COREY, TIM],
  'Maths & statistics · linear algebra, probability': [B3B1, STATQUEST, KHA],
  'NumPy & Pandas': [KEITH, ANALYST, FCF],
  'ML fundamentals · regression to trees': [B3B1, FASTAI, DLAI],
  'scikit-learn · pipelines and evaluation': [DLAI, FCF],
  'Deep learning basics · neural networks': [KARP, FASTAI, B3B1, DLAI],
  'One deployed ML project': [DLAI, FASTAI, FCF],
  'Model deployment & monitoring basics': [DLAI, FCF],

  /* cyber */
  'Networking · TCP/IP, DNS, HTTP, TLS': [NCHUCK, FCF, KHA],
  'Linux · permissions, processes, logs': [NCHUCK, FCF],
  'Web fundamentals · requests, cookies, auth': [NCHUCK, FCF, PORTSWIG],
  'OWASP Top 10 · injection to access control': [PORTSWIG, TRYHM, HTH],
  'Tools · Burp Suite, Nmap, Wireshark': [TRYHM, HTH, NCHUCK],
  'Python / Bash scripting': [TIM, COREY, FCF],
  'Hands-on labs · 20 rooms or labs': [TRYHM, HTH, PORTSWIG],
  'One CTF write-up + certification plan': [HTH, TRYHM, PORTSWIG],
  'Cloud security · IAM, shared responsibility & cloud threats': [NCHUCK, TRYHM, FCF],

  /* appended topics */
  'International relations · neighbourhood, partners & forums': [STUDYIQ, VAJIRAM],
  'Science & technology · space, defence & emerging tech': [STUDYIQ, VAJIRAM, KHA],
  'Generative AI & LLMs · APIs, RAG and evaluation': [KARP, FASTAI, DLAI, FCF],

  /* CTET teacher */
  'Child development & pedagogy · learning theories to inclusion': [UNAC, KHA],
  'Language 1 · comprehension, grammar & pedagogy (English/Hindi)': [LUCY, BBC, UNAC],
  'Language 2 · second language & classroom pedagogy': [LUCY, BBC],
  'Mathematics · Class 1–8 concepts & teaching methods': [KHA, PW],
  'EVS & Social Studies · Class 1–8 concepts and pedagogy': [KHA, UNAC],
  'Science · Class 6–8 concepts and pedagogy (Paper 2)': [KHA, PW],
  'Previous CTET papers & mock tests': [UNAC, ADDA],
  'After CTET · KVS, DSSSB & state teacher recruitments': [UNAC, ADDA],

  /* SBI PO */
  'SBI Prelims · English, quant & reasoning speed sets': [BANKERS, ADDA],
  'SBI Mains · data interpretation & advanced reasoning': [BANKERS, ADDA, ANALYST],
  'SBI Mains · quantitative aptitude & English depth': [BANKERS, LUCY, BBC],
  'General awareness · economy, banking & current affairs': [BANKERS, ADDA],
  'Descriptive writing · essay & letter (mains)': [BANKERS, LUCY],
  'Psychometric test, GD & interview preparation': [BANKERS, ADDA],

  /* NDA */
  'NDA Maths · Class 11–12 algebra, calculus & vectors': [KHA, PW, UNAC],
  'GAT English · grammar, vocabulary & comprehension': [LUCY, BBC],
  'GAT General Knowledge · physics, chemistry & biology': [KHA, PW],
  'GAT Social Studies · history, polity & geography': [KHA, UNAC],
  'GAT Current affairs & defence awareness': [ADDA, UNAC],
  'SSB · screening, psychology, GTO & interview': [UNAC, ADDA],

  /* RRB ALP */
  'CBT 1 · mathematics & mental ability': [ADDA, KHA],
  'CBT 1 · general science, GK & current affairs': [ADDA, KHA],
  'CBT 2 · maths, physics & chemistry depth': [PW, KHA],
  'CBT 2 · basic science, computer & trade basics': [ADDA, PW],
  'CBAT · computer-based aptitude test drills': [ADDA],
  'Document verification & medical preparation': [ADDA],

  /* Data Engineer */
  'Advanced SQL & data modelling · star schemas that scale': [ANALYST, KEITH],
  'Python for pipelines · APIs, files & orchestration basics': [COREY, TIM, FCF],
  'ETL vs ELT · batch, CDC & streaming concepts': [ANALYST, KEITH],
  'Apache Spark · DataFrames, partitioning & performance': [TIM, FCF],
  'Airflow & dbt · scheduled, tested transformations': [KEITH, ANALYST],
  'Data warehouses · Snowflake, BigQuery & Redshift patterns': [ANALYST, KEITH],
  'Data quality, lineage & pipeline observability': [KEITH, ANALYST],
  'Capstone pipeline · source to warehouse to dashboard': [ANALYST, KEITH, FCF],

  /* DevOps Engineer */
  'Linux administration for ops · users, permissions, services': [FCF, TIM],
  'Git & CI/CD pipelines · GitHub Actions end-to-end': [FCF, TRAV, NINJA],
  'Docker · images, compose & registries': [TIM, FCF, TRAV],
  'Kubernetes essentials · pods, services, troubleshooting': [TIM, FCF],
  'Terraform · infrastructure as code fundamentals': [TIM, FCF],
  'Cloud for DevOps · AWS/Azure core services in practice': [FCF, TRAV],
  'Monitoring, logging & incident basics · Prometheus & Grafana': [FCF, TIM],
  'Capstone · deploy a 3-tier app with full pipelines': [TRAV, FCF, TIM],

  /* Salesforce Developer */
  'Salesforce org, Lightning & Trailhead fundamentals': [FCF, TRAV],
  'Apex programming · triggers, classes & SOQL/SOSL': [TRAV, FCF],
  'Lightning Web Components · UI that reps actually use': [TRAV, NINJA],
  'Flows & automation · record-triggered, screen & scheduled': [TRAV],
  'Data model, security & sharing · OWD, roles, profiles': [TRAV, FCF],
  'Integrations · REST callouts, named credentials & Platform Events': [TRAV],
  'Testing & deployment · Apex tests, SFDX & change sets': [TRAV, FCF],
  'Platform Developer I practice & Trailhead projects': [TRAV, FCF],

  /* ServiceNow Developer */
  'ServiceNow platform & ITSM fundamentals · instances & navigation': [SNOW],
  'Tables, forms & dictionaries · data modelling on SNOW': [SNOW],
  'Client scripts, UI policies & business rules': [SNOW],
  'Flow Designer & workflows · approvals that actually work': [SNOW],
  'Script includes, REST & integrations': [SNOW],
  'CSA certification prep · domain blueprint & practice': [SNOW],

  /* school: Class 11 & 12 new streams */
  'Physics · Class 11 full syllabus': [KHA, PW, UNAC],
  'Chemistry · Class 11 full syllabus': [KHA, CHEM, UNAC],
  'Maths · Class 11 full syllabus': [KHA, PW],
  'Biology · Class 11 full syllabus': [KHA, PW, UNAC],
  'Biology · full syllabus': [KHA, PW],
  'Entrance prep · NEET selected chapters': [PW, UNAC],
  'Previous-year papers & annual exam practice': [UNAC],
  'Accountancy · Class 11 recording & financial statements': [UNAC],
  'Economics · Class 11 statistics & micro basics': [KHA, UNAC],
  'Business Studies · Class 11 business fundamentals': [UNAC],
  'History · Class 11 world history themes': [UNAC, KHA],
  'Political Science · Class 11 Constitution & theory': [UNAC, KHA],
  'Geography · Class 11 physical geography & India': [KHA, UNAC],
  'History · Class 12 themes in Indian history': [STUDYIQ, UNAC],
  'Political Science · contemporary world & Indian politics': [STUDYIQ, UNAC],
  'Geography · Class 12 human geography & India': [KHA, UNAC],
};

/** Fallback channels when a topic has no dedicated list. */
const UNIVERSAL: Channel[] = [KHA, FCF, STATQUEST];

/**
 * 3–4 well-known channels for a topic. If the topic has no dedicated
 * entry, return the universal list (still "famous" and free).
 */
export function channelsFor(name: string, _phase: Topic['phase']): Channel[] {
  const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const direct = YOUTUBE[name];
  if (direct) return direct.slice(0, 4);
  const key = Object.keys(YOUTUBE).find((k) => squash(k) === squash(name));
  if (key) return YOUTUBE[key].slice(0, 4);
  return UNIVERSAL;
}

/** Paid-course search links for a subject (Udemy/Coursera) — honest search URLs, no dead deep links. */
export function paidSearchLinks(topicName: string): { name: string; url: string; note: string }[] {
  const q = topicName.split(/[·(]/)[0].trim().replace(/\s+/g, ' ');
  const enc = encodeURIComponent(q);
  return [
    {
      name: `Udemy — ${q}`,
      url: `https://www.udemy.com/courses/search/?q=${enc}`,
      note: `Paid courses on ${q} (discounts frequent; compare ratings first)`,
    },
    {
      name: `Coursera — ${q}`,
      url: `https://www.coursera.org/search?query=${enc}`,
      note: `Paid specializations & courses on ${q} (audit options vary)`,
    },
  ];
}
