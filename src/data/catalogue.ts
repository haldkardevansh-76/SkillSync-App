import type { Opportunity, Resource, Target, Topic } from '../lib/types';
import { chaptersFor } from './chapters';

export const SOURCES_CHECKED = '2026-12-19';

const R = (name: string, url: string, note?: string): Resource => ({ name, url, note });

type Row = {
  name: string;
  phase: Topic['phase'];
  hours: number;
  importance: 1 | 2 | 3;
  why: string;
  res?: Resource;
  after?: string;
  subtopics?: string[];
};

const row = (
  name: string,
  phase: Topic['phase'],
  hours: number,
  importance: 1 | 2 | 3,
  why: string,
  res?: Resource,
  after?: string,
  subtopics?: string[]
): Row => ({ name, phase, hours, importance, why, res, after, subtopics });

const opp = (
  name: string,
  provider: string,
  url: string,
  window: string,
  note: string,
  timeSensitive = false
): Opportunity => ({ name, provider, url, window, note, timeSensitive });

interface Seed extends Omit<Target, 'topics'> {
  rows: Row[];
}

const mk = (seed: Seed): Target => ({
  id: seed.id,
  name: seed.name,
  kind: seed.kind,
  group: seed.group,
  subtitle: seed.subtitle,
  blurb: seed.blurb,
  opps: seed.opps,
  eligibility: seed.eligibility,
  topics: seed.rows.map((r, i) => ({
    id: `${seed.id}-${i + 1}`,
    name: r.name,
    phase: r.phase,
    hours: r.hours,
    importance: r.importance,
    why: r.why,
    res: r.res,
    afterName: r.after,
    subtopics: r.subtopics && r.subtopics.length > 0 ? r.subtopics : chaptersFor(r.name, r.phase),
  })),
});

const ncert = R('NCERT textbook (free PDF)', 'https://ncert.nic.in/textbook.php');
const nptel = R('NPTEL / SWAYAM', 'https://swayam.gov.in/');
const pib = R('PIB daily releases', 'https://pib.gov.in/');

/* ------------------------------------------------------------------ school */

const class12science = mk({
  id: 'class-12-science',
  name: 'Class 12 · Science (PCM)',
  kind: 'school',
  group: 'School · classes 11–12',
  subtitle: 'CBSE / State · Physics, Chemistry, Maths',
  blurb: 'Board score and entrance score need different work. Boards want full coverage; entrances want speed on selected chapters. The plan separates them.',
  rows: [
    row('Physics · full syllabus', 'core', 55, 3, 'Longest to revise; starts slowest if you wait.', ncert),
    row('Chemistry · physical, organic, inorganic', 'core', 50, 3, 'Organic needs repeated short sessions, not one long block.', ncert),
    row('Maths · calculus, algebra, vectors', 'core', 55, 3, 'Practice volume matters more than reading here.', ncert),
    row('English · core course', 'core', 20, 2, 'A quick, reliable score if you keep it warm.', ncert),
    row('Board paper practice · 5 years + sample', 'practice', 24, 3, 'Marks come from presentation and time control.', R('CBSE sample papers', 'https://cbseacademic.nic.in/')),
    row('Entrance prep · JEE / NEET selected chapters', 'practice', 40, 2, 'Only if you are sitting one — skip it otherwise.', R('NTA JEE Main', 'https://jeemain.nta.nic.in/')),
  ],
  opps: [
    opp('NCERT textbooks', 'NCERT', 'https://ncert.nic.in/textbook.php', 'Free · always open', 'Boards and both entrances are built on these.'),
    opp('SWAYAM physics & chemistry courses', 'SWAYAM', 'https://swayam.gov.in/', 'Enrolment cycles · check current dates', 'Free to learn; some courses charge only for the proctored exam.', true),
  ],
});

const class12commerce = mk({
  id: 'class-12-commerce',
  name: 'Class 12 · Commerce',
  kind: 'school',
  group: 'School · classes 11–12',
  subtitle: 'Accountancy, Business Studies, Economics',
  blurb: 'Accountancy is the paper that separates scores. It needs daily small practice, so it is scheduled first and revisited every week.',
  rows: [
    row('Accountancy · partnership, company accounts', 'core', 50, 3, 'One wrong format costs the whole question; practise formats.', ncert),
    row('Economics · micro, macro, Indian economy', 'core', 45, 3, 'Diagrams and definitions carry easy marks.', ncert),
    row('Business Studies · management, marketing', 'core', 40, 2, 'High-scoring if you learn the answer structure.', ncert),
    row('Applied Maths / Maths', 'core', 35, 2, 'Keep it warm; it is easy to forget without weekly sums.', ncert),
    row('English · core course', 'core', 20, 2, 'Fast marks with reading and writing practice.', ncert),
    row('Board papers · 5 years + sample', 'practice', 20, 3, 'Format practice is where the last 10% comes from.', R('CBSE sample papers', 'https://cbseacademic.nic.in/')),
  ],
  opps: [
    opp('CBSE sample papers & marking schemes', 'CBSE Academic', 'https://cbseacademic.nic.in/', 'Free · published before boards', 'Check the exact answer format examiners reward.'),
  ],
});

const class11Pcm = mk({
  id: 'class-11-science-pcm',
  name: 'Class 11 · Science (PCM)',
  kind: 'school',
  group: 'School · classes 11–12',
  subtitle: 'CBSE / State · Physics, Chemistry, Maths',
  blurb: 'Class 11 is the bridge year: physics and maths get abstract fast. Building the NCERT base here is what makes Class 12 (and JEE) feel manageable.',
  eligibility: { minAge: 14, maxAge: 18, education: 'Class 10 pass', note: 'Stream allotment rules vary by school/state.' },
  rows: [
    row('Physics · Class 11 full syllabus', 'core', 50, 3, 'Kinematics to waves — the concepts every later chapter assumes.', ncert),
    row('Chemistry · Class 11 full syllabus', 'core', 45, 3, 'Mole concept and bonding decide most of Class 12 chemistry.', ncert),
    row('Maths · Class 11 full syllabus', 'core', 50, 3, 'Sets to limits & derivatives — practice volume beats reading.', ncert),
    row('English · core course', 'core', 20, 2, 'A quick, reliable score if you keep it warm.', ncert),
    row('Previous-year papers & annual exam practice', 'practice', 20, 3, 'School annual papers follow predictable unit weightage.', R('CBSE sample papers', 'https://cbseacademic.nic.in/')),
  ],
  opps: [
    opp('NCERT textbooks', 'NCERT', 'https://ncert.nic.in/textbook.php', 'Free · always open', 'Boards and entrances are built on these.'),
  ],
});

const class11Pcb = mk({
  id: 'class-11-science-pcb',
  name: 'Class 11 · Science (PCB)',
  kind: 'school',
  group: 'School · classes 11–12',
  subtitle: 'CBSE / State · Physics, Chemistry, Biology',
  blurb: 'The NEET foundation year. Biology is diagram-heavy and NCERT-line-based — the students who underline NCERT in Class 11 thank themselves in Class 12.',
  eligibility: { minAge: 14, maxAge: 18, education: 'Class 10 pass', note: 'Stream allotment rules vary by school/state.' },
  rows: [
    row('Physics · Class 11 full syllabus', 'core', 45, 3, 'NEET physics starts from these exact units.', ncert),
    row('Chemistry · Class 11 full syllabus', 'core', 45, 3, 'Physical chemistry formulas here carry into Class 12.', ncert),
    row('Biology · Class 11 full syllabus', 'core', 55, 3, 'NCERT is the syllabus — diagrams and line-by-line reading win marks.', ncert),
    row('English · core course', 'core', 20, 2, 'A quick, reliable score if you keep it warm.', ncert),
    row('Previous-year papers & annual exam practice', 'practice', 20, 3, 'School annual papers follow predictable unit weightage.', R('CBSE sample papers', 'https://cbseacademic.nic.in/')),
  ],
  opps: [
    opp('NCERT textbooks', 'NCERT', 'https://ncert.nic.in/textbook.php', 'Free · always open', 'NEET questions trace back to NCERT lines.'),
  ],
});

const class12Pcb = mk({
  id: 'class-12-science-pcb',
  name: 'Class 12 · Science (PCB)',
  kind: 'school',
  group: 'School · classes 11–12',
  subtitle: 'CBSE / State · Physics, Chemistry, Biology',
  blurb: 'Board score and NEET score need different work: boards want presentation, NEET wants NCERT-speed recall. The plan separates them.',
  eligibility: { minAge: 16, maxAge: 20, education: 'Class 11 science stream', note: 'NEET eligibility (age/category) is notified by NTA each year.' },
  rows: [
    row('Physics · full syllabus', 'core', 50, 3, 'Current electricity and optics carry the most board weight.', ncert),
    row('Chemistry · physical, organic, inorganic', 'core', 50, 3, 'Organic mechanisms need repeated short sessions.', ncert),
    row('Biology · full syllabus', 'core', 55, 3, 'Reproduction, genetics and ecology are NCERT-line questions.', ncert),
    row('English · core course', 'core', 20, 2, 'A quick, reliable score if you keep it warm.', ncert),
    row('Board paper practice · 5 years + sample', 'practice', 24, 3, 'Marks come from presentation and time control.', R('CBSE sample papers', 'https://cbseacademic.nic.in/')),
    row('Entrance prep · NEET selected chapters', 'practice', 45, 2, 'Only if you are sitting NEET — skip it otherwise.', R('NTA NEET', 'https://neet.nta.nic.in/')),
  ],
  opps: [
    opp('NCERT textbooks', 'NCERT', 'https://ncert.nic.in/textbook.php', 'Free · always open', 'Boards and NEET are built on these lines.'),
    opp('NTA NEET notifications', 'NTA', 'https://neet.nta.nic.in/', 'Annual cycle · check dates', 'Eligibility, pattern and application dates.', true),
  ],
});

const class11Commerce = mk({
  id: 'class-11-commerce',
  name: 'Class 11 · Commerce',
  kind: 'school',
  group: 'School · classes 11–12',
  subtitle: 'Accountancy, Business Studies, Economics',
  blurb: 'Class 11 commerce is foundation-setting: recording transactions correctly now is what makes Class 12 accounts feel easy instead of overwhelming.',
  eligibility: { minAge: 14, maxAge: 18, education: 'Class 10 pass', note: 'Stream allotment rules vary by school/state.' },
  rows: [
    row('Accountancy · Class 11 recording & financial statements', 'core', 45, 3, 'Journal to trial balance fluency decides Class 12 speed.', ncert),
    row('Economics · Class 11 statistics & micro basics', 'core', 40, 3, 'Statistics is formula-based and highly scoring.', ncert),
    row('Business Studies · Class 11 business fundamentals', 'core', 35, 2, 'Concept-clearing here makes Class 12 management chapters revision.', ncert),
    row('Applied Maths / Maths', 'core', 35, 2, 'Keep it warm; it is easy to forget without weekly sums.', ncert),
    row('English · core course', 'core', 20, 2, 'Fast marks with reading and writing practice.', ncert),
    row('Previous-year papers & annual exam practice', 'practice', 18, 3, 'Format practice is where the last 10% comes from.', R('CBSE sample papers', 'https://cbseacademic.nic.in/')),
  ],
  opps: [
    opp('NCERT textbooks', 'NCERT', 'https://ncert.nic.in/textbook.php', 'Free · always open', 'Class 11–12 commerce is built entirely on NCERT.'),
  ],
});

const class11Humanities = mk({
  id: 'class-11-humanities',
  name: 'Class 11 · Humanities (Arts)',
  kind: 'school',
  group: 'School · classes 11–12',
  subtitle: 'History, Political Science, Geography, Economics',
  blurb: 'Humanities rewards structured notes, not thick textbooks. Class 11 builds the analytical base — timeline sense in history, constitutional thinking in polity, map sense in geography.',
  eligibility: { minAge: 14, maxAge: 18, education: 'Class 10 pass', note: 'Stream allotment rules vary by school/state.' },
  rows: [
    row('History · Class 11 world history themes', 'core', 35, 3, 'Themes-based answers score more than dates memorised.', ncert),
    row('Political Science · Class 11 Constitution & theory', 'core', 35, 3, 'Core concepts here carry directly into Class 12 polity.', ncert),
    row('Geography · Class 11 physical geography & India', 'core', 35, 3, 'Diagrams and map work are where easy marks hide.', ncert),
    row('Economics · Class 11 statistics & micro basics', 'core', 35, 2, 'Statistics portion is formula-based and highly scoring.', ncert),
    row('English · core course', 'core', 20, 2, 'Fast marks with reading and writing practice.', ncert),
    row('Previous-year papers & annual exam practice', 'practice', 18, 3, 'Answer structure (intro–body–conclusion) is the scoring skill.', R('CBSE sample papers', 'https://cbseacademic.nic.in/')),
  ],
  opps: [
    opp('NCERT textbooks', 'NCERT', 'https://ncert.nic.in/textbook.php', 'Free · always open', 'Humanities boards are NCERT-line based.'),
  ],
});

const class12Humanities = mk({
  id: 'class-12-humanities',
  name: 'Class 12 · Humanities (Arts)',
  kind: 'school',
  group: 'School · classes 11–12',
  subtitle: 'History, Political Science, Geography, Economics',
  blurb: 'Class 12 humanities is answer-writing season: the same knowledge scores double with structure, evidence and map/diagram work. CUET builds on this base.',
  eligibility: { minAge: 16, maxAge: 20, education: 'Class 11 humanities stream', note: 'CUET eligibility is notified per university/course.' },
  rows: [
    row('History · Class 12 themes in Indian history', 'core', 40, 3, 'Parts I–III demand evidence-based answers, not summaries.', ncert),
    row('Political Science · contemporary world & Indian politics', 'core', 40, 3, 'Two books, two answer styles — theory vs applied politics.', ncert),
    row('Geography · Class 12 human geography & India', 'core', 40, 3, 'Map work and data questions carry assured marks.', ncert),
    row('Economics · micro, macro, Indian economy', 'core', 40, 2, 'Diagrams and definitions carry easy marks.', ncert),
    row('English · core course', 'core', 20, 2, 'Fast marks with reading and writing practice.', ncert),
    row('Board papers · 5 years + sample', 'practice', 20, 3, 'Presentation and answer structure decide the top band.', R('CBSE sample papers', 'https://cbseacademic.nic.in/')),
  ],
  opps: [
    opp('NCERT textbooks', 'NCERT', 'https://ncert.nic.in/textbook.php', 'Free · always open', 'Boards and CUET draw from NCERT.'),
    opp('CUET UG notifications (NTA)', 'NTA', 'https://cuet.nta.nic.in/', 'Annual cycle · check dates', 'University admission test for humanities graduates.', true),
  ],
});

/* ----------------------------------------------------------------- college */

const btechSem = mk({
  id: 'btech-sem',
  name: 'B.Tech · semester exams (CSE)',
  kind: 'college',
  group: 'College · semester',
  subtitle: 'CSE / IT · one semester',
  blurb: 'Semester exams are won in the last four weeks, but labs and assignments decide your internal marks. Both are on the plan.',
  rows: [
    row('DSA · arrays to graphs', 'core', 25, 3, 'Repeats in every technical interview you will ever sit.', R('NeetCode roadmap', 'https://neetcode.io/roadmap')),
    row('DBMS · normalisation, SQL, transactions', 'core', 18, 3, 'Theory paper plus the most-asked interview topic.', R('SQLBolt', 'https://sqlbolt.com/')),
    row('Operating Systems · processes, memory, scheduling', 'core', 18, 3, 'Standard 5-mark questions repeat every year.', nptel),
    row('Computer Networks · layers, TCP/IP, routing', 'core', 18, 2, 'Diagram-based answers are quick marks.', nptel),
    row('OOP · classes, inheritance, polymorphism', 'core', 15, 2, 'Also the language lab viva.', R('GeeksforGeeks OOP', 'https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/')),
    row('Discrete Maths / probability', 'core', 16, 2, 'Supports DSA and later ML papers.', nptel),
    row('Lab records & assignments', 'practice', 8, 3, 'Internal marks are already decided before the written exam.'),
    row('Previous papers · timed', 'practice', 12, 3, 'Same questions, same structure, year after year.'),
  ],
  opps: [
    opp('NPTEL CSE courses', 'NPTEL', 'https://nptel.ac.in/', 'Enrolment cycles · check current dates', 'Free video lectures aligned to the standard syllabus.', true),
    opp('CS50x · Introduction to Computer Science', 'Harvard / edX', 'https://cs50.harvard.edu/x/', 'Free audit · start anytime', 'Fills gaps in C, memory and data structures.'),
  ],
});

const gateCse = mk({
  id: 'gate-cse',
  name: 'GATE · Computer Science',
  kind: 'college',
  group: 'College · entrance',
  subtitle: 'CSE · one exam cycle',
  blurb: 'GATE rewards depth on a fixed syllabus. The plan front-loads the heavy subjects and keeps the last four weeks for full mocks and revision only.',
  rows: [
    row('Algorithms & data structures', 'core', 45, 3, 'Highest-weight subject in the paper, year after year.', R('GATE CSE syllabus', 'https://gate.iitk.ac.in/')),
    row('Operating Systems', 'core', 24, 3, 'Predictable numericals; high return per hour.', nptel),
    row('DBMS', 'core', 22, 3, 'Small syllabus, frequent questions.', nptel),
    row('Computer Networks', 'core', 22, 2, 'Formulae plus standard numericals.', nptel),
    row('Theory of Computation', 'core', 24, 2, 'Needs slow, careful first pass.', nptel),
    row('Compiler Design', 'core', 16, 2, 'Parsing questions repeat in shape.', nptel),
    row('Digital Logic', 'core', 16, 2, 'Quick marks if you drill K-maps and flip-flops.', nptel),
    row('Computer Organisation & Architecture', 'core', 20, 2, 'Pipelining and cache questions are near-guaranteed.', nptel),
    row('Engineering Maths & aptitude', 'core', 24, 2, 'Easy to postpone, easy to lose 15 marks.', nptel),
    row('Full-length mocks & error log', 'practice', 24, 3, 'The last month should be exam simulation, not new topics.'),
  ],
  opps: [
    opp('Official GATE syllabus & papers', 'IIT / GATE', 'https://gate.iitk.ac.in/', 'Free · always open', 'The syllabus and previous papers are the source of truth.'),
    opp('NPTEL core CSE lectures', 'NPTEL', 'https://nptel.ac.in/', 'Enrolment cycles · check current dates', 'Free lectures taught by IIT faculty.', true),
  ],
});

const placement = mk({
  id: 'placement-tech',
  name: 'Campus placement · technical rounds',
  kind: 'college',
  group: 'College · placement',
  subtitle: 'SDE / analyst roles · final year',
  blurb: 'Placements test a narrow set of things repeatedly. This plan covers the full technical round — DSA, CS fundamentals, projects and mocks — instead of only DSA.',
  rows: [
    row('DSA patterns · arrays, strings, trees, graphs, DP', 'core', 60, 3, 'Sixty percent of every technical round, in some form.', R('NeetCode 150', 'https://neetcode.io/practice')),
    row('DBMS & SQL', 'core', 20, 3, 'Asked in almost every interview, often as a live query.', R('SQLBolt', 'https://sqlbolt.com/')),
    row('Operating Systems', 'core', 14, 2, 'Standard viva questions: deadlock, paging, scheduling.', nptel),
    row('Computer Networks', 'core', 14, 2, 'TCP vs UDP, DNS, HTTP — a short, repeatable list.', nptel),
    row('OOP & one language in depth', 'core', 14, 2, 'You will be asked to explain your own code.', R('GeeksforGeeks OOP', 'https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/')),
    row('Projects · make two explainable', 'portfolio', 18, 3, 'Interviewers spend most of the time on your projects.', R('roadmap.sh projects', 'https://roadmap.sh/projects')),
    row('Mock interviews · 1 per week', 'practice', 14, 3, 'Speaking the answer is a different skill from knowing it.', R('Pramp free mocks', 'https://www.pramp.com/')),
    row('Resume, GitHub, LinkedIn cleanup', 'portfolio', 6, 3, 'A recruiter spends under a minute here.', R('Awesome README', 'https://github.com/matiassingers/awesome-readme')),
  ],
  opps: [
    opp('NeetCode 150', 'NeetCode', 'https://neetcode.io/practice', 'Free · always open', 'A curated, ordered DSA set — no random grinding.'),
    opp('CS50x', 'Harvard / edX', 'https://cs50.harvard.edu/x/', 'Free audit · start anytime', 'Best free filler for CS fundamentals.'),
  ],
});

const aptitude = mk({
  id: 'aptitude',
  name: 'Placement aptitude & reasoning',
  kind: 'college',
  group: 'College · placement',
  subtitle: 'Aptitude round · all companies',
  blurb: 'The aptitude round eliminates more students than the coding round. It is speed-based, so the plan is short bursts with a timer, not long reading.',
  rows: [
    row('Quantitative aptitude · arithmetic', 'core', 26, 3, 'Percentages, ratios, time-speed — always present.', R('IndiaBix aptitude', 'https://www.indiabix.com/aptitude/questions-and-answers/')),
    row('Logical reasoning · series, puzzles, seating', 'core', 22, 3, 'Pattern recognition improves fast with daily sets.', R('IndiaBix reasoning', 'https://www.indiabix.com/logical-reasoning/questions-and-answers/')),
    row('Verbal · grammar, reading, para jumbles', 'core', 18, 2, 'Cut-offs here surprise people who skipped it.', R('IndiaBix verbal', 'https://www.indiabix.com/verbal-ability/questions-and-answers/')),
    row('Data interpretation · tables, charts', 'core', 14, 3, 'Calculator-free speed decides the score.', R('IndiaBix DI', 'https://www.indiabix.com/data-interpretation/questions-and-answers/')),
    row('Timed sectional sets', 'practice', 16, 3, 'Accuracy under a clock is the actual exam skill.', R('IndiaBix online tests', 'https://www.indiabix.com/online-test/aptitude-test/')),
  ],
  opps: [
    opp('IndiaBix practice sets', 'IndiaBix', 'https://www.indiabix.com/', 'Free · always open', 'Topic-wise and timed tests with solutions.'),
  ],
});

/* -------------------------------------------------------------------- govt */

const sscCgl = mk({
  id: 'ssc-cgl',
  name: 'SSC CGL',
  kind: 'govt',
  group: 'Government · SSC',
  subtitle: 'Tier 1 + Tier 2 · graduate level',
  blurb: 'Four subjects, one cut-off. The plan covers every section, then switches to previous papers and mocks in the last third — the stage most candidates skip.',
  eligibility: {
    minAge: 18,
    maxAge: 32,
    education: 'Bachelor’s degree',
    note: 'Age bands and relaxations differ by post and category. The official notification overrides this page.',
  },
  rows: [
    row('Quantitative aptitude · arithmetic + advanced maths', 'core', 60, 3, 'Highest-weight section and the slowest to improve.', R('SSC CGL syllabus', 'https://ssc.gov.in/')),
    row('General intelligence & reasoning', 'core', 45, 3, 'Fastest section to raise with daily practice.', R('IndiaBix reasoning', 'https://www.indiabix.com/logical-reasoning/questions-and-answers/')),
    row('English comprehension', 'core', 45, 3, 'Vocabulary and grammar rules repeat every year.', R('SSC English practice', 'https://www.indiabix.com/verbal-ability/questions-and-answers/')),
    row('General awareness', 'core', 50, 3, 'Static GK plus current affairs; needs spaced revision.', ncert),
    row('Current affairs · monthly', 'core', 20, 2, 'One monthly digest beats daily scrolling.', pib),
    row('Previous-year papers · 10 years', 'practice', 30, 3, 'The paper repeats in shape, often in content.', R('SSC previous papers', 'https://ssc.gov.in/')),
    row('Full mocks + error log', 'practice', 30, 3, 'Two mocks a week, then fix what broke.', R('SSC mock tests', 'https://ssc.gov.in/')),
  ],
  opps: [
    opp('SSC CGL official notification', 'Staff Selection Commission', 'https://ssc.gov.in/', 'Before the next cycle · check dates', 'Eligibility, age band and exam pattern are defined only here.', true),
    opp('PIB daily releases', 'Press Information Bureau', 'https://pib.gov.in/', 'Free · daily', 'Government schemes and appointments — the usual current-affairs source.', true),
  ],
});

const sscChsl = mk({
  id: 'ssc-chsl',
  name: 'SSC CHSL',
  kind: 'govt',
  group: 'Government · SSC',
  subtitle: 'Tier 1 + Tier 2 · 12th pass',
  blurb: 'Same four subjects as CGL at a lower difficulty, plus a typing test that quietly fails a lot of candidates. Typing practice is on the plan from week one.',
  eligibility: {
    minAge: 18,
    maxAge: 27,
    education: 'Class 12 pass',
    note: 'Post-wise age limits apply. Confirm in the official notification.',
  },
  rows: [
    row('Quantitative aptitude', 'core', 45, 3, 'Arithmetic-weighted; speed matters more than tricks.', R('SSC CHSL syllabus', 'https://ssc.gov.in/')),
    row('Reasoning', 'core', 35, 3, 'Most reliable section for a high score.', R('IndiaBix reasoning', 'https://www.indiabix.com/logical-reasoning/questions-and-answers/')),
    row('English', 'core', 40, 3, 'Grammar rules and vocabulary carry the paper.', R('IndiaBix verbal', 'https://www.indiabix.com/verbal-ability/questions-and-answers/')),
    row('General awareness', 'core', 35, 3, 'Static GK is predictable and finite.', ncert),
    row('Typing test · 35 wpm', 'practice', 12, 3, 'A qualifying test — failing it cancels the whole result.', R('TypingClub', 'https://www.typingclub.com/')),
    row('Previous papers + mocks', 'practice', 24, 3, 'Sectional timing is the real difficulty.', R('SSC previous papers', 'https://ssc.gov.in/')),
  ],
  opps: [
    opp('SSC CHSL official notification', 'Staff Selection Commission', 'https://ssc.gov.in/', 'Before the next cycle · check dates', 'Typing-test rules and eligibility are set here.', true),
  ],
});

const ibpsPo = mk({
  id: 'ibps-po',
  name: 'IBPS PO',
  kind: 'govt',
  group: 'Government · Banking',
  subtitle: 'Prelims + Mains + interview',
  blurb: 'Sectional timers make banking exams a speed game. The plan builds accuracy first, then adds timed sets, then full mocks — with banking awareness started early, not in the last month.',
  eligibility: {
    minAge: 20,
    maxAge: 30,
    education: 'Bachelor’s degree',
    note: 'Age relaxation applies for reserved categories. Check the official notification.',
  },
  rows: [
    row('Quantitative aptitude · arithmetic + DI', 'core', 55, 3, 'Data interpretation decides the cut-off.', R('IBPS PO syllabus', 'https://www.ibps.in/')),
    row('Reasoning ability · puzzles, seating, syllogism', 'core', 50, 3, 'Puzzle sets are the time sink; practise in sets.', R('IndiaBix reasoning', 'https://www.indiabix.com/logical-reasoning/questions-and-answers/')),
    row('English language', 'core', 40, 3, 'Reading comprehension plus grammar; sectional cut-off applies.', R('IndiaBix verbal', 'https://www.indiabix.com/verbal-ability/questions-and-answers/')),
    row('Banking & general awareness', 'core', 45, 3, 'Banking terms, RBI policy, schemes — finite and learnable.', R('RBI publications', 'https://www.rbi.org.in/')),
    row('Data interpretation drills', 'core', 20, 3, 'Calculation speed without a calculator is trainable.', R('IndiaBix DI', 'https://www.indiabix.com/data-interpretation/questions-and-answers/')),
    row('Full mocks with sectional timing', 'practice', 30, 3, 'The exam is a timing puzzle more than a knowledge test.', R('IBPS mock tests', 'https://www.ibps.in/')),
    row('Interview & banking current affairs', 'practice', 10, 2, 'Only after clearing mains — but start the reading habit now.', pib),
  ],
  opps: [
    opp('IBPS official notifications', 'IBPS', 'https://www.ibps.in/', 'Before each cycle · check dates', 'Prelims, mains and interview dates plus eligibility.', true),
    opp('RBI notifications & publications', 'Reserve Bank of India', 'https://www.rbi.org.in/', 'Free · always open', 'Banking-awareness source that examiners actually use.', true),
  ],
});

const rrbNtpc = mk({
  id: 'rrb-ntpc',
  name: 'RRB NTPC',
  kind: 'govt',
  group: 'Government · Railways',
  subtitle: 'CBT 1 + CBT 2 · 12th pass / graduate',
  blurb: 'Three sections, 90 minutes, negative marking. General awareness is the largest block, so the plan gives it more weeks than most candidates do.',
  eligibility: {
    minAge: 18,
    maxAge: 33,
    education: 'Class 12 pass (post-wise)',
    note: 'Different posts have different qualifications. Check the official CEN.',
  },
  rows: [
    row('Mathematics', 'core', 40, 3, 'Class 10 level, but speed and accuracy decide.', R('RRB NTPC syllabus', 'https://www.rrbcdg.gov.in/')),
    row('General intelligence & reasoning', 'core', 30, 3, 'Quick marks with daily short sets.', R('IndiaBix reasoning', 'https://www.indiabix.com/logical-reasoning/questions-and-answers/')),
    row('General awareness', 'core', 45, 3, 'The largest section — history, polity, science, current events.', ncert),
    row('Current affairs', 'core', 15, 2, 'Last six months is usually enough.', pib),
    row('Previous papers + mocks', 'practice', 20, 3, 'Negative marking punishes guessing; practise restraint.', R('RRB previous papers', 'https://www.rrbcdg.gov.in/')),
  ],
  opps: [
    opp('RRB official CEN notifications', 'Railway Recruitment Board', 'https://www.rrbcdg.gov.in/', 'Before each cycle · check dates', 'Vacancy, eligibility and exam pattern — official only.', true),
  ],
});

const upscPrelims = mk({
  id: 'upsc-prelims',
  name: 'UPSC CSE · Prelims',
  kind: 'govt',
  group: 'Government · Civil Services',
  subtitle: 'GS Paper 1 + CSAT',
  blurb: 'Prelims is an elimination exam. The plan covers the full GS syllabus, keeps CSAT qualifying-only, and gives the final weeks to revision and mock analysis.',
  eligibility: {
    minAge: 21,
    maxAge: 32,
    education: 'Bachelor’s degree',
    note: 'Attempts and age limits vary by category. Verify in the official notification.',
  },
  rows: [
    row('Polity & governance', 'core', 50, 3, 'Highest-yield subject; questions are direct.', R('UPSC syllabus', 'https://upsc.gov.in/')),
    row('Modern & ancient history', 'core', 45, 3, 'Static but repeated in different forms.', ncert),
    row('Geography', 'core', 40, 3, 'Maps and physical geography carry easy marks.', ncert),
    row('Indian economy', 'core', 40, 3, 'Terms and policy basics, not deep maths.', R('Economic Survey', 'https://www.indiabudget.gov.in/economicsurvey/')),
    row('Environment & ecology', 'core', 25, 2, 'Small syllabus, steady question count.', pib),
    row('Current affairs · monthly compilation', 'core', 30, 3, 'One digest per month beats daily news.', R('PIB', 'https://pib.gov.in/')),
    row('CSAT · qualifying paper', 'core', 20, 2, 'Only needs 33% — do not over-invest.', R('UPSC CSAT papers', 'https://upsc.gov.in/')),
    row('Mocks + revision cycles', 'practice', 40, 3, 'Prelims is won in revision, not first reading.'),
    row('International relations · neighbourhood, partners & forums', 'core', 30, 2, 'India-centric questions repeat every year from neighbourhood and multilateral forums.', R('MEA annual report & PIB', 'https://www.mea.gov.in/')),
    row('Science & technology · space, defence & emerging tech', 'core', 25, 2, 'Fact-based and current; NCERT science plus monthly updates cover most of it.', R('PIB science & tech releases', 'https://pib.gov.in/')),
  ],
  opps: [
    opp('UPSC official notification & syllabus', 'UPSC', 'https://upsc.gov.in/', 'Before each cycle · check dates', 'The only authoritative syllabus and eligibility source.', true),
    opp('PIB daily', 'Press Information Bureau', 'https://pib.gov.in/', 'Free · daily', 'Government schemes and appointments for current affairs.', true),
  ],
});

/* -------------------------------------------------------------------- jobs */

const dataAnalyst = mk({
  id: 'data-analyst',
  name: 'Data Analyst',
  kind: 'job',
  group: 'Private · data',
  subtitle: 'Entry level · 0–2 years',
  blurb: 'Excel, SQL and one BI tool are enough for a first analyst role. Python and statistics come after, so the plan starts with what you can show fastest.',
  rows: [
    row('Excel · formulas, lookups, pivot tables', 'foundation', 14, 3, 'The tool every analyst job assumes you already know.', R('Excel practice · Microsoft', 'https://support.microsoft.com/en-us/excel')),
    row('SQL · SELECT to joins and GROUP BY', 'core', 25, 3, 'Every analyst interview includes a live query.', R('SQLBolt', 'https://sqlbolt.com/'), 'Excel · formulas, lookups, pivot tables'),
    row('Power BI · model, visuals, DAX basics', 'core', 25, 3, 'Reads your Excel sheets directly, so the first dashboard comes fast.', R('Microsoft Learn · Power BI', 'https://learn.microsoft.com/en-us/training/powerplatform/power-bi'), 'Excel · formulas, lookups, pivot tables'),
    row('Statistics · averages, distributions, significance', 'core', 20, 2, 'Stops you from drawing wrong conclusions in interviews.', R('Khan Academy statistics', 'https://www.khanacademy.org/math/statistics-probability')),
    row('Python · syntax, functions, files', 'core', 25, 2, 'Needed once data stops fitting in a spreadsheet.', R('freeCodeCamp Python', 'https://www.freecodecamp.org/learn/scientific-computing-with-python/')),
    row('Pandas · cleaning and grouping', 'core', 15, 3, 'The actual day-to-day of a Python-using analyst.', R('Kaggle Learn Pandas', 'https://www.kaggle.com/learn/pandas'), 'Python · syntax, functions, files'),
    row('Dashboard project · one real dataset', 'portfolio', 18, 3, 'The single thing that gets you shortlisted.', R('Kaggle datasets', 'https://www.kaggle.com/datasets')),
    row('Explaining findings · 5-slide story', 'portfolio', 8, 3, 'Analysts are hired to explain, not just to chart.', R('Storytelling with data', 'https://www.storytellingwithdata.com/')),
  ],
  opps: [
    opp('Microsoft Learn · Power BI path', 'Microsoft', 'https://learn.microsoft.com/en-us/training/powerplatform/power-bi', 'Free · always open', 'Hands-on modules for the exact tool on your plan.'),
    opp('Kaggle Learn micro-courses', 'Kaggle', 'https://www.kaggle.com/learn', 'Free · always open', 'Short, practical courses with free datasets.'),
  ],
});

const sde = mk({
  id: 'sde',
  name: 'Software Engineer (SDE)',
  kind: 'job',
  group: 'Private · engineering',
  subtitle: 'Entry level · product companies',
  blurb: 'Interviews test four things: DSA, fundamentals, your projects, and how you explain them. The plan treats each as its own workstream.',
  rows: [
    row('DSA · patterns and problem sets', 'core', 70, 3, 'The largest single block in any SDE interview loop.', R('NeetCode roadmap', 'https://neetcode.io/roadmap')),
    row('DBMS & SQL', 'core', 20, 3, 'Schema design and query questions appear in most loops.', R('SQLBolt', 'https://sqlbolt.com/')),
    row('Operating Systems', 'core', 20, 2, 'Processes, threads, deadlocks — a short, fixed list.', nptel),
    row('Computer Networks', 'core', 18, 2, 'HTTP, DNS, TCP — enough to answer confidently.', nptel),
    row('OOP + one language in depth', 'core', 20, 3, 'You must be able to justify design choices in your own code.', R('roadmap.sh backend', 'https://roadmap.sh/backend')),
    row('System design basics', 'core', 16, 2, 'Even entry loops ask how you would scale a small service.', R('System Design Primer', 'https://github.com/donnemartin/system-design-primer')),
    row('Two shippable projects', 'portfolio', 25, 3, 'Depth beats count; be able to explain every trade-off.', R('roadmap.sh projects', 'https://roadmap.sh/projects')),
    row('Mock interviews & resume', 'practice', 17, 3, 'Practice out loud before the real loop.', R('Pramp free mocks', 'https://www.pramp.com/')),
  ],
  opps: [
    opp('NeetCode 150', 'NeetCode', 'https://neetcode.io/practice', 'Free · always open', 'Ordered DSA practice instead of random problem counts.'),
    opp('System Design Primer', 'GitHub · donnemartin', 'https://github.com/donnemartin/system-design-primer', 'Free · always open', 'The standard free reference for design basics.'),
  ],
});

const fullstack = mk({
  id: 'fullstack',
  name: 'Full-stack Developer',
  kind: 'job',
  group: 'Private · engineering',
  subtitle: 'Entry level · web products',
  blurb: 'You need one stack you can build and deploy end to end. The plan goes HTML → JS → React → Node → database → deploy, then a single portfolio project that uses all of it.',
  rows: [
    row('HTML & CSS · layout, responsive, accessibility', 'foundation', 20, 3, 'Everything above it breaks if this is shaky.', R('MDN · Learn web development', 'https://developer.mozilla.org/en-US/docs/Learn')),
    row('JavaScript · language and DOM', 'core', 35, 3, 'The base for React and Node; do not rush it.', R('javascript.info', 'https://javascript.info/')),
    row('React · components, state, effects', 'core', 30, 3, 'The default frontend skill in job listings.', R('React docs', 'https://react.dev/learn'), 'JavaScript · language and DOM'),
    row('Node.js & Express · REST APIs', 'core', 25, 3, 'Turns a frontend into a full product.', R('Express guide', 'https://expressjs.com/en/guide/routing.html'), 'JavaScript · language and DOM'),
    row('SQL & database design', 'core', 18, 3, 'Every real app stores data somewhere.', R('SQLBolt', 'https://sqlbolt.com/')),
    row('Git, deployment & environment variables', 'core', 8, 3, 'A live URL is worth more than a local folder.', R('Vercel docs', 'https://vercel.com/docs')),
    row('Auth, APIs and error handling', 'core', 14, 2, 'The difference between a demo and an app.', R('roadmap.sh full-stack', 'https://roadmap.sh/full-stack')),
    row('One full-stack portfolio project', 'portfolio', 35, 3, 'The single strongest signal for a first job.', R('roadmap.sh projects', 'https://roadmap.sh/projects')),
  ],
  opps: [
    opp('freeCodeCamp curriculum', 'freeCodeCamp', 'https://www.freecodecamp.org/learn', 'Free · always open', 'Certification paths that match this plan closely.'),
    opp('MDN web docs', 'Mozilla', 'https://developer.mozilla.org/', 'Free · always open', 'Reference you will keep using after the roadmap ends.'),
  ],
});

const aiMl = mk({
  id: 'ai-ml',
  name: 'AI / ML Engineer',
  kind: 'job',
  group: 'Private · data',
  subtitle: 'Entry level · applied ML',
  blurb: 'ML roles ask for maths you can use, not maths you memorised. The plan builds Python and statistics first, then models, then one deployed project.',
  rows: [
    row('Python for data work', 'foundation', 20, 3, 'Every library below assumes comfortable Python.', R('freeCodeCamp Python', 'https://www.freecodecamp.org/learn/scientific-computing-with-python/')),
    row('Maths & statistics · linear algebra, probability', 'foundation', 30, 3, 'Interviewers test intuition, not proofs.', R('Khan Academy', 'https://www.khanacademy.org/math')),
    row('NumPy & Pandas', 'core', 18, 3, 'The daily tools of the job.', R('Kaggle Learn Pandas', 'https://www.kaggle.com/learn/pandas'), 'Python for data work'),
    row('ML fundamentals · regression to trees', 'core', 35, 3, 'The core of every entry-level ML interview.', R('ML Crash Course', 'https://developers.google.com/machine-learning/crash-course')),
    row('scikit-learn · pipelines and evaluation', 'core', 20, 3, 'Shows you can build, not just read about models.', R('scikit-learn guide', 'https://scikit-learn.org/stable/user_guide.html')),
    row('Deep learning basics · neural networks', 'core', 30, 2, 'Needed for most modern ML job descriptions.', R('fast.ai', 'https://course.fast.ai/')),
    row('One deployed ML project', 'portfolio', 30, 3, 'A working endpoint beats a notebook.', R('Kaggle competitions', 'https://www.kaggle.com/competitions')),
    row('Model deployment & monitoring basics', 'portfolio', 12, 2, 'Where most portfolios stop — and where you can stand out.', R('Made With ML', 'https://madewithml.com/')),
    row('Generative AI & LLMs · APIs, RAG and evaluation', 'core', 22, 3, 'Employers now expect LLM features; retrieval and evaluation separate toys from products.', R('Hugging Face course', 'https://huggingface.co/learn')),
  ],
  opps: [
    opp('fast.ai Practical Deep Learning', 'fast.ai', 'https://course.fast.ai/', 'Free · always open', 'Free course, code-first, no maths gatekeeping.'),
    opp('Kaggle Learn + competitions', 'Kaggle', 'https://www.kaggle.com/learn', 'Free · always open', 'Datasets, notebooks and public leaderboards.'),
  ],
});

const cyber = mk({
  id: 'cybersecurity',
  name: 'Cybersecurity Analyst',
  kind: 'job',
  group: 'Private · security',
  subtitle: 'Entry level · SOC / offensive',
  blurb: 'Security interviews ask what you have broken, not what you have read. The plan pairs fundamentals with hands-on labs and one documented CTF write-up.',
  rows: [
    row('Networking · TCP/IP, DNS, HTTP, TLS', 'foundation', 22, 3, 'Every attack and defence is explained through this.', R('Professor Messer Network+', 'https://www.professormesser.com/')),
    row('Linux · permissions, processes, logs', 'foundation', 18, 3, 'Most security tooling runs here first.', R('Linux Journey', 'https://linuxjourney.com/')),
    row('Web fundamentals · requests, cookies, auth', 'core', 16, 3, 'You cannot test what you cannot build.', R('MDN web security', 'https://developer.mozilla.org/en-US/docs/Web/Security')),
    row('OWASP Top 10 · injection to access control', 'core', 28, 3, 'The shared vocabulary of every security interview.', R('OWASP Top 10', 'https://owasp.org/www-project-top-ten/'), 'Web fundamentals · requests, cookies, auth'),
    row('Tools · Burp Suite, Nmap, Wireshark', 'core', 16, 3, 'Interviewers ask which tool and why.', R('PortSwigger Academy', 'https://portswigger.net/web-security')),
    row('Python / Bash scripting', 'core', 20, 2, 'Automating a check is a junior analyst’s edge.', R('Automate the Boring Stuff', 'https://automatetheboringstuff.com/')),
    row('Hands-on labs · 20 rooms or labs', 'practice', 25, 3, 'Evidence of practice beats certificate names.', R('TryHackMe', 'https://tryhackme.com/')),
    row('One CTF write-up + certification plan', 'portfolio', 8, 2, 'A write-up proves you understood the finding.', R('PortSwigger labs', 'https://portswigger.net/web-security/all-labs')),
    row('Cloud security · IAM, shared responsibility & cloud threats', 'core', 16, 2, 'Most real breaches now happen in cloud misconfiguration, not app code.', R('AWS security well-architected labs', 'https://aws.amazon.com/security/')),
  ],
  opps: [
    opp('PortSwigger Web Security Academy', 'PortSwigger', 'https://portswigger.net/web-security', 'Free · always open', 'Free labs that mirror real interview questions.'),
    opp('TryHackMe free rooms', 'TryHackMe', 'https://tryhackme.com/', 'Free rooms · always open', 'Guided, hands-on practice with a progress path.'),
  ],
});

/* ------------------------------------------------------------------ govt + */

const ugcNet = mk({
  id: 'ugc-net',
  name: 'UGC NET · JRF / Assistant Professor',
  kind: 'govt',
  group: 'Research & academia',
  subtitle: 'Paper 1 (common) + Paper 2 (your PG subject)',
  blurb: 'NET rewards syllabus depth in one PG subject plus fast Paper 1 reasoning. JRF adds a monthly fellowship and PhD pathway; qualify once and you can apply for Assistant Professor posts.',
  eligibility: {
    minAge: 18,
    maxAge: 30,
    education: 'PG with 55% (50% reserved categories)',
    note: 'JRF age cap is 30 for the general category with relaxations; Assistant Professor has no upper age limit. Check the NTA notification.',
  },
  rows: [
    row('Paper 1 · teaching, research & ICT aptitude', 'foundation', 45, 3, 'Common to every subject and highly coachable — the easiest marks in NET.', R('UGC NET syllabus (NTA)', 'https://ugcnet.nta.ac.in/')),
    row('Paper 1 · reasoning, DI & environment speed drills', 'practice', 25, 2, 'Paper 1 is a speed test; accuracy per minute decides your rank.', R('NTA previous papers', 'https://ugcnet.nta.ac.in/')),
    row('Paper 2 · your PG subject, unit by unit', 'core', 110, 3, 'The subject paper decides JRF vs mere qualification.', R('UGC NET syllabus (NTA)', 'https://ugcnet.nta.ac.in/')),
    row('Paper 2 · previous-year questions, topic-wise', 'practice', 40, 3, 'NET repeats concepts across cycles in new wording.', R('NTA archives', 'https://ugcnet.nta.ac.in/')),
    row('Full mocks & exam-day screen practice', 'practice', 25, 2, 'Two papers back-to-back in CBT mode is its own stamina test.'),
  ],
  opps: [
    opp('UGC NET notification (NTA)', 'NTA', 'https://ugcnet.nta.ac.in/', 'Twice a year · Dec & June cycles', 'Official syllabus, dates and eligibility — only source that counts.', true),
    opp('CSIR NET (science subjects)', 'NTA / CSIR', 'https://csirnet.nta.ac.in/', 'Twice a year', 'For Life/Physical/Chemical/Mathematical/Earth sciences JRF.', true),
  ],
});

const rbiGradeB = mk({
  id: 'rbi-grade-b',
  kind: 'govt',
  name: 'RBI Grade B · Officer',
  group: 'Banking & regulators',
  subtitle: 'Phase 1 + Phase 2 (descriptive) + Interview',
  blurb: 'One of India’s hardest banking exams: Phase 2 is descriptive and economics-heavy. The plan separates the speed-based Phase 1 from the writing-heavy Phase 2.',
  eligibility: {
    minAge: 21,
    maxAge: 30,
    education: 'Bachelor’s degree with 60% (General) / 50% (reserved)',
    note: 'Age relaxations apply by category. Verify in the RBI notification each cycle.',
  },
  rows: [
    row('Phase 1 · GA, reasoning, quant & English', 'core', 70, 3, 'A qualifying speed round — you must clear every section, not just the total.', R('RBI official site', 'https://rbi.org.in/')),
    row('Phase 2 Paper 1 · Economic & Social Issues (ESI)', 'core', 60, 3, 'Half the Phase 2 weight; NCERT economics plus current data wins here.', R('RBI Bulletin & reports', 'https://rbi.org.in/')),
    row('Phase 2 Paper 2 · Finance & Management', 'core', 60, 3, 'The differentiator most candidates under-prepare.', R('RBI circulars & SEBI material', 'https://www.sebi.gov.in/')),
    row('Descriptive writing · précis, essay & comprehension', 'practice', 30, 2, 'Handwritten, timed, and unforgiving of vague writing.', R('RBI previous papers', 'https://rbi.org.in/')),
    row('Interview & institution awareness', 'portfolio', 18, 2, 'RBI asks about its own regulations, recent policy and your academic base.', R('RBI annual report', 'https://rbi.org.in/')),
  ],
  opps: [
    opp('RBI Grade B notification', 'Reserve Bank of India', 'https://rbi.org.in/', 'Annual cycle · check dates', 'Vacancies, pattern and eligibility in one official notice.', true),
    opp('SEBI Grade A (similar regulator route)', 'SEBI', 'https://www.sebi.gov.in/', 'Irregular cycles', 'Same officer-grade pathway in the markets regulator.', true),
  ],
});

const cdsExam = mk({
  id: 'cds',
  name: 'CDS · IMA / OTA / Naval / Air Force',
  kind: 'govt',
  group: 'Defence & services',
  subtitle: 'UPSC written (IMA/OTA) + SSB interview',
  blurb: 'CDS is the graduate entry to the armed forces. Written decides who reaches SSB, where officer-like qualities — not marks — decide the final merit.',
  eligibility: {
    minAge: 19,
    maxAge: 25,
    education: 'Graduate (IMA/OTA); Physics & Maths for Naval/Air Force',
    note: 'Age bands differ by academy (IMA 19–24, OTA 19–25). Unmarried status applies — check the UPSC notification.',
  },
  rows: [
    row('CDS English · grammar, vocab & comprehension', 'core', 40, 3, 'Same paper for all academies and very scoring with practice.', R('NCERT English + UPSC papers', 'https://upsc.gov.in/')),
    row('CDS General Knowledge · polity to current affairs', 'core', 55, 3, 'The widest GK paper among graduate defence entries.', R('NCERT + PIB current affairs', 'https://pib.gov.in/')),
    row('Elementary Maths · algebra, trig & statistics (IMA/INA/AFA)', 'core', 45, 2, 'Required only for IMA, Naval and Air Force — skip for OTA.', R('NCERT Maths (Class 11–12)', 'https://ncert.nic.in/textbook.php')),
    row('SSB · screening, psychology & GTO tasks', 'practice', 25, 3, 'Stage 1 screening eliminates most before psychology even starts.', R('Indian Army official entry pages', 'https://www.joinindianarmy.nic.in/')),
    row('SSB interview & personality preparation', 'portfolio', 15, 2, 'Interviewers probe GK, academics and defence awareness deeply.', R('Indian Army official entry pages', 'https://www.joinindianarmy.nic.in/')),
  ],
  opps: [
    opp('CDS notification (UPSC)', 'UPSC', 'https://upsc.gov.in/', 'Twice a year · Feb & Sep cycles', 'Academy-wise eligibility, dates and syllabus.', true),
    opp('Territorial Army entry', 'Indian Army', 'https://www.joinindianarmy.nic.in/', 'Annual cycle', 'Part-time officer entry for employed graduates.', true),
  ],
});

const afcatExam = mk({
  id: 'afcat',
  name: 'AFCAT · Flying & Ground Duty',
  kind: 'govt',
  group: 'Defence & services',
  subtitle: 'AFCAT written + AFSB testing · EKT for technical',
  blurb: 'The Air Force officer entry for graduates. AFCAT written is shorter and faster than CDS, so selection hinges on AFSB testing and, for pilots, the CPSS machine test.',
  eligibility: {
    minAge: 20,
    maxAge: 26,
    education: 'Graduate with 60% · Maths & Physics at 12th level',
    note: 'Flying branch caps at 24 years. Technical branches need engineering/physics-maths degrees. Check the AFCAT notification.',
  },
  rows: [
    row('AFCAT verbal ability & comprehension', 'core', 25, 3, 'Fast, predictable questions — free marks if your basics are clean.', R('AFCAT official portal', 'https://afcat.cdac.in/')),
    row('AFCAT numerical ability & reasoning', 'core', 30, 3, 'Arithmetic plus non-verbal reasoning at speed.', R('AFCAT official portal', 'https://afcat.cdac.in/')),
    row('General awareness & defence current affairs', 'core', 20, 2, 'History, geography, polity and service-wise current affairs.', R('PIB defence releases', 'https://pib.gov.in/')),
    row('Military aptitude & spatial reasoning', 'core', 20, 2, 'The section that separates AFCAT from generic aptitude papers.', R('AFSB practice material', 'https://afcat.cdac.in/')),
    row('EKT · engineering knowledge (technical branches)', 'core', 35, 2, 'Only for Flying (Technical) and Ground Duty (Technical).', R('AFCAT official portal', 'https://afcat.cdac.in/')),
    row('AFSB testing & pilot aptitude (CPSS)', 'practice', 18, 3, 'Computerised Pilot Selection System cannot be crammed — preparation is about familiarity.', R('Indian Air Force careers', 'https://careerindianairforce.cdac.in/')),
  ],
  opps: [
    opp('AFCAT notification & results', 'Indian Air Force via C-DAC', 'https://afcat.cdac.in/', 'Twice a year · Feb & Aug cycles', 'Branch-wise eligibility and AFSB dates.', true),
    opp('NCC Special Entry (armed forces)', 'Indian Army', 'https://www.joinindianarmy.nic.in/', 'Twice a year', 'Direct SSB entry for NCC ‘C’ certificate holders.', true),
  ],
});

const catExam = mk({
  id: 'cat',
  name: 'CAT · IIM & MBA Entrance',
  kind: 'college',
  group: 'Management & law',
  subtitle: 'VARC + DILR + QA · then GD/PI/WAT',
  blurb: 'CAT is 66 questions in 120 minutes across three sections. Percentiles matter more than marks, so strategy — which questions to attempt — is half the battle.',
  eligibility: {
    minAge: 18,
    maxAge: 99,
    education: 'Bachelor’s degree with 50% (45% reserved categories)',
    note: 'Final-year students can apply. IIMs have no upper age limit; work experience is welcomed but not required.',
  },
  rows: [
    row('CAT VARC · RC & para completion', 'core', 45, 3, 'Four RCs dominate; elimination technique beats slow reading.', R('CAT official site & mocks', 'https://iimcat.ac.in/')),
    row('CAT DILR · logical & data puzzles', 'core', 50, 3, 'The percentile-maker: two solved sets beat four half-solved ones.', R('CAT official site & mocks', 'https://iimcat.ac.in/')),
    row('CAT Quantitative Aptitude · arithmetic to geometry', 'core', 45, 3, 'Averages, percentages, P&C and geometry carry most weight.', R('CAT official site & mocks', 'https://iimcat.ac.in/')),
    row('Full mocks, sectional strategy & percentile tracking', 'practice', 35, 3, 'CAT rewards attempt selection; mocks teach exactly that.', R('CAT previous papers (IIM)', 'https://iimcat.ac.in/')),
    row('GD / WAT / Personal Interview preparation', 'portfolio', 15, 2, 'Shortlists convert on interview depth, not CAT score alone.', R('IIM admission pages', 'https://iimcat.ac.in/')),
  ],
  opps: [
    opp('CAT registration & notification', 'IIMs (rotating organiser)', 'https://iimcat.ac.in/', 'Registrations Aug–Sep · exam Nov', 'Official pattern, cities and eligibility.', true),
    opp('XAT / SNAP / NMAT alternatives', 'XLRI · Symbiosis · GMAC', 'https://www.xatonline.in/', 'Winter cycle', 'Backup management entrances with different patterns.', true),
  ],
});

const clatExam = mk({
  id: 'clat',
  name: 'CLAT · NLU Law Entrance',
  kind: 'college',
  group: 'Management & law',
  subtitle: 'UG law entrance for 22 National Law Universities',
  blurb: 'CLAT is built around comprehension: five subjects tested through passages and legal-reasoning sets, at high speed. No prior law or GK-memorisation helps beyond legal aptitude.',
  eligibility: {
    minAge: 15,
    maxAge: 99,
    education: 'Class 12 with 45% (40% reserved categories)',
    note: 'Final-year Class 12 students can apply. PG-CLAT needs a law degree.',
  },
  rows: [
    row('English · RC, grammar & vocabulary', 'core', 30, 3, 'Long passages at speed — comprehension technique over familiarity.', R('CLAT Consortium official site', 'https://consortiumofnlus.ac.in/')),
    row('Current affairs & general knowledge', 'core', 35, 3, 'Static GK plus last year’s controversies, awards and reports.', R('PIB + Consortium sample papers', 'https://pib.gov.in/')),
    row('Legal reasoning · torts, contracts & constitutional basics', 'core', 35, 3, 'No law background needed; principles-plus-facts questions only.', R('Consortium sample papers', 'https://consortiumofnlus.ac.in/')),
    row('Logical reasoning · critical & analytical', 'core', 25, 2, 'Assumption, inference and argument questions dominate.', R('Consortium sample papers', 'https://consortiumofnlus.ac.in/')),
    row('Quantitative techniques · Class 10 maths, applied', 'core', 15, 1, 'Only ~10% weightage; basics with speed is enough.', R('NCERT Class 10 Maths', 'https://ncert.nic.in/textbook.php')),
    row('Mock tests & time strategy (120 questions, 120 minutes)', 'practice', 25, 3, 'CLAT is a race: section order and skipping decide ranks.', R('Consortium previous papers', 'https://consortiumofnlus.ac.in/')),
  ],
  opps: [
    opp('CLAT notification & centres', 'Consortium of NLUs', 'https://consortiumofnlus.ac.in/', 'Registrations Jul–Oct · exam Dec', 'Participating NLUs, seat matrix and pattern.', true),
    opp('AIBE (Bar enrolment after law)', 'Bar Council of India', 'https://www.barcouncilofindia.org/', 'After LL.B. completion', 'The qualifying exam to practise law in India.', false),
  ],
});

const neetPg = mk({
  id: 'neet-pg',
  name: 'NEET PG · MD/MS Admission',
  kind: 'govt',
  group: 'Medical',
  subtitle: 'NBEMS national ranking exam for MD/MS/MDS seats',
  blurb: 'NEET PG ranks you for every MD/MS seat in India. It tests clinical application, not recall — subject revision must be case-based and rapid.',
  eligibility: {
    minAge: 20,
    maxAge: 99,
    education: 'MBBS with completed compulsory rotating internship',
    note: 'Internship completion cut-off is notified each cycle. Foreign graduates need FMGE screening first.',
  },
  rows: [
    row('Pre & para-clinical · anatomy to PSM', 'core', 80, 3, 'High-yield, image-based and heavily repeated in recall questions.', R('NBEMS official site', 'https://natboard.edu.in/')),
    row('Clinical medicine & surgery · cases and algorithms', 'core', 110, 3, 'The bulk of the paper: applied diagnosis and management.', R('NBEMS official site', 'https://natboard.edu.in/')),
    row('OBG, paediatrics & superspeciality-weighted topics', 'core', 70, 3, 'Clinical vignettes from these carry disproportionate weight.', R('NBEMS previous patterns', 'https://natboard.edu.in/')),
    row('Rapid revision sprints & recall-question drills', 'practice', 45, 3, 'Second and third revisions in the final 60 days decide rank jumps.', R('NBEMS mock/discussion material', 'https://natboard.edu.in/')),
    row('Counselling, seat matrix & choice strategy', 'portfolio', 8, 2, 'MCC counselling rounds punish casual choice-filling.', R('MCC counselling portal', 'https://mcc.nic.in/')),
  ],
  opps: [
    opp('NEET PG notification & bulletin', 'NBEMS', 'https://natboard.edu.in/', 'Annual cycle · exam mid-year', 'Eligibility, internship cut-off and pattern.', true),
    opp('INI-CET (AIIMS/JIPMER/PGI/NIMHANS)', 'AIIMS New Delhi', 'https://www.aiimsexams.ac.in/', 'Twice a year', 'Separate entrance for six premier institutes.', true),
    opp('USMLE pathway overview', 'FSMB / NBME', 'https://www.usmle.org/', 'Year-round steps', 'For doctors targeting US residency instead.', false),
  ],
});

const drdoScientist = mk({
  id: 'drdo-scientist',
  name: 'DRDO Scientist B · Defence Research',
  kind: 'govt',
  group: 'Research & scientists',
  subtitle: 'GATE-based shortlisting + interview (CEPTAM for technicians)',
  blurb: 'DRDO Scientist ‘B’ hires engineers and scientists into defence labs, mostly through GATE scores followed by interview. Depth in one technical subject matters more than breadth.',
  eligibility: {
    minAge: 18,
    maxAge: 28,
    education: 'B.E./B.Tech or M.Sc in a notified discipline',
    note: 'Discipline-wise GATE papers are notified per cycle. Age relaxation by category applies.',
  },
  rows: [
    row('Technical subject · GATE-paper depth in your branch', 'core', 90, 3, 'Your GATE score in one paper is the shortlisting currency.', R('DRDO official site', 'https://www.drdo.gov.in/')),
    row('Engineering mathematics & general aptitude', 'core', 25, 2, 'The common 25-mark GATE GA + maths slab everyone attempts.', R('GATE syllabus (IIT/NID)', 'https://gate.nta.ac.in/')),
    row('Previous GATE papers & subject mocks', 'practice', 35, 3, 'PYQs reveal which units actually carry marks.', R('DRDO recruitment notices', 'https://www.drdo.gov.in/')),
    row('Interview · project, subject depth & defence awareness', 'portfolio', 20, 2, 'Panel probes your final-year project far beyond the resume.', R('DRDO labs & programmes', 'https://www.drdo.gov.in/')),
  ],
  opps: [
    opp('DRDO Scientist B notification', 'DRDO (RAC)', 'https://www.drdo.gov.in/', 'Irregular cycles · watch GATE season', 'Disciplines, GATE paper codes and interview weightage.', true),
    opp('ISRO Scientist/Engineer (similar route)', 'ISRO', 'https://www.isro.gov.in/', 'Annual cycle', 'Written test instead of GATE for most posts.', false),
  ],
});

/* ------------------------------------------------------------ international */

const ieltsAcademic = mk({
  id: 'ielts-academic',
  name: 'IELTS Academic',
  kind: 'international',
  group: 'Language tests',
  subtitle: 'Listening · Reading · Writing · Speaking · Band score 0–9',
  blurb: 'The most accepted English test for study and migration abroad. Universities typically ask for 6.5–7.5 overall with no band below 6.0 — writing is where most Indian candidates lose marks.',
  eligibility: {
    minAge: 14,
    maxAge: 99,
    education: 'No formal education requirement · Class 12 level English recommended',
    note: 'Two variants exist: Academic (study) and General Training (work/migration). Universities ask for Academic.',
  },
  rows: [
    row('IELTS Listening · 4 sections, one play, no rewind', 'core', 22, 3, 'Notes, maps and multiple choice across daily-life to academic talks.', R('British Council free IELTS resources', 'https://takeielts.britishcouncil.org/')),
    row('IELTS Academic Reading · 3 passages, 60 minutes', 'core', 28, 3, 'Speed-reading and question-type strategy, not perfection.', R('IDP IELTS free resources', 'https://www.ielts.idp.com/')),
    row('IELTS Writing Task 1 · describe the chart or process', 'core', 22, 3, '150 words, 20 minutes — overview first, data second.', R('British Council writing guides', 'https://takeielts.britishcouncil.org/')),
    row('IELTS Writing Task 2 · essay in 40 minutes', 'core', 28, 3, 'The band-decider: clear position, developed ideas, clean paragraphs.', R('British Council writing guides', 'https://takeielts.britishcouncil.org/')),
    row('IELTS Speaking · Parts 1, 2 & 3 fluency practice', 'core', 18, 2, 'Recorded and live-tested; fluency beats memorised answers.', R('IDP IELTS free resources', 'https://www.ielts.idp.com/')),
    row('Full mock tests & band-wise error tracking', 'practice', 18, 3, 'One full simulation per week shows which band is dragging you.'),
  ],
  opps: [
    opp('Test booking & dates (IDP / British Council)', 'IELTS partners', 'https://ielts.org/take-a-test', 'Multiple slots every month worldwide', 'Computer-delivered results in 1–5 days; One Skill Retake available.', true),
    opp('Duolingo English Test (accepted alternative)', 'Duolingo', 'https://englishtest.duolingo.com/', 'On-demand · at home', 'Accepted by thousands of universities; results in 48 hours.', false),
  ],
});

const toeflIbt = mk({
  id: 'toefl-ibt',
  name: 'TOEFL iBT',
  kind: 'international',
  group: 'Language tests',
  subtitle: 'Reading · Listening · Speaking · Writing (ETS)',
  blurb: 'The North-American favourite English test. ETS redesigned it in 2026 (adaptive Reading/Listening, new 1–6 scale), so check the current format on the ETS site before you book.',
  eligibility: {
    minAge: 14,
    maxAge: 99,
    education: 'No formal education requirement',
    note: 'Scores valid 2 years. US universities commonly ask 79–100 on the legacy scale; confirm the equivalent on the new scale with your target university.',
  },
  rows: [
    row('TOEFL Reading · adaptive academic passages', 'core', 24, 3, 'Campus and academic texts under time pressure.', R('ETS TOEFL official resources', 'https://www.ets.org/toefl')),
    row('TOEFL Listening · lectures & conversations', 'core', 24, 3, 'Note-taking is the skill being tested, not just hearing.', R('ETS TOEFL official resources', 'https://www.ets.org/toefl')),
    row('TOEFL Speaking · independent & integrated tasks', 'core', 20, 2, '45 seconds to organise, 60 to answer — structure beats vocabulary.', R('ETS TOEFL official resources', 'https://www.ets.org/toefl')),
    row('TOEFL Writing · integrated & academic discussion', 'core', 24, 3, 'Read-listen-write integration is the core TOEFL pattern.', R('ETS TOEFL official resources', 'https://www.ets.org/toefl')),
    row('Full-length practice & score prediction', 'practice', 18, 3, 'ETS PowerPrep-style practice mirrors the real computer test.'),
  ],
  opps: [
    opp('TOEFL booking & at-home edition', 'ETS', 'https://www.ets.org/toefl', 'Year-round · 50+ dates', 'Test centres and home edition with strict proctoring rules.', true),
    opp('IELTS Academic (widely accepted alternative)', 'IELTS partners', 'https://ielts.org/take-a-test', 'Monthly slots', 'Accepted almost everywhere TOEFL is.', false),
  ],
});

const greGeneral = mk({
  id: 'gre-general',
  name: 'GRE General Test',
  kind: 'international',
  group: 'Admissions tests',
  subtitle: 'Verbal · Quantitative · Analytical Writing (ETS)',
  blurb: 'The graduate-admissions test for MS/PhD abroad. Scores are valid 5 years, and most programs look at quant first — a 165+ quant is the usual MS expectation.',
  eligibility: {
    minAge: 17,
    maxAge: 99,
    education: 'No formal requirement · undergraduate maths expected for quant',
    note: 'Many programs now waive GRE; check each university before paying for the test.',
  },
  rows: [
    row('GRE Verbal · text completion & sentence equivalence', 'core', 35, 3, 'Vocabulary in context, not word-list memorisation alone.', R('ETS GRE official practice', 'https://www.ets.org/gre')),
    row('GRE Reading comprehension · short & long passages', 'core', 25, 2, 'Purpose, inference and logic questions in academic prose.', R('ETS GRE official practice', 'https://www.ets.org/gre')),
    row('GRE Quantitative · arithmetic, algebra, geometry & data', 'core', 40, 3, 'No calculus. Tricky wording, easy syllabus.', R('Khan Academy math', 'https://www.khanacademy.org/math')),
    row('GRE Analytical Writing · one essay, 30 minutes', 'core', 12, 1, 'One “Analyse an Issue” essay — structure over brilliance.', R('ETS essay prompts library', 'https://www.ets.org/gre')),
    row('ETS PowerPrep mocks & score-choice strategy', 'practice', 20, 3, 'Score Choice lets you send your best attempt — plan attempts accordingly.'),
  ],
  opps: [
    opp('GRE booking & ScoreSelect', 'ETS', 'https://www.ets.org/gre', 'Year-round', 'Send scores selectively; at-home edition available.', true),
    opp('TOEFL iBT (required alongside GRE)', 'ETS', 'https://www.ets.org/toefl', 'Year-round', 'Most US programs want both scores.', false),
  ],
});

const gmatFocus = mk({
  id: 'gmat-focus',
  name: 'GMAT Focus Edition',
  kind: 'international',
  group: 'Admissions tests',
  subtitle: 'Quantitative · Verbal · Data Insights (GMAC)',
  blurb: 'The MBA admissions test worldwide, redesigned as Focus Edition: shorter, computer-adaptive, and built around Data Insights (charts and tables) instead of geometry-heavy quant.',
  eligibility: {
    minAge: 18,
    maxAge: 99,
    education: 'No formal requirement · bachelor’s degree typical for applicants',
    note: 'Scores valid 5 years. Focus Edition replaced the legacy GMAT in 2024 — older scores still accepted by many schools.',
  },
  rows: [
    row('GMAT Quantitative Reasoning · arithmetic & algebra', 'core', 35, 3, 'Number properties, rates and linear equations under adaptive pressure.', R('GMAC official practice (mba.com)', 'https://www.mba.com/exams/gmat-focus-edition')),
    row('GMAT Verbal Reasoning · critical reasoning & reading', 'core', 30, 3, 'Argument logic and dense passages; grammar questions are gone.', R('GMAC official practice (mba.com)', 'https://www.mba.com/exams/gmat-focus-edition')),
    row('GMAT Data Insights · charts, tables & multi-source reasoning', 'core', 35, 3, 'The new differentiator: graphs, two-part analysis and table interpretation.', R('GMAC official practice (mba.com)', 'https://www.mba.com/exams/gmat-focus-edition')),
    row('Official mocks & adaptive attempt strategy', 'practice', 22, 3, 'Skipping and sequencing matter in adaptive tests — mocks teach both.'),
  ],
  opps: [
    opp('GMAT booking & score sends', 'GMAC (mba.com)', 'https://www.mba.com/exams/gmat-focus-edition', 'Year-round · test centres', 'Five free score reports included with registration.', true),
    opp('GRE as an accepted alternative', 'ETS', 'https://www.ets.org/gre', 'Year-round', 'Most MBA programs now accept GRE too.', false),
  ],
});

const satExam = mk({
  id: 'sat',
  name: 'SAT · US Undergraduate Admissions',
  kind: 'international',
  group: 'Admissions tests',
  subtitle: 'Digital SAT · Reading & Writing + Math (College Board)',
  blurb: 'The digital adaptive SAT taken by Class 11–12 students applying to US universities. Official Bluebook practice is free and mirrors the real adaptive modules.',
  eligibility: {
    minAge: 13,
    maxAge: 19,
    education: 'Class 11–12 students (there is no minimum grade requirement)',
    note: 'Take it in Class 11 and again in early Class 12 for the best score superscoring options.',
  },
  rows: [
    row('Digital SAT Reading & Writing · passages & grammar-in-context', 'core', 40, 3, 'Short passages, one question each — evidence and expression of ideas.', R('College Board SAT suite', 'https://satsuite.collegeboard.org/sat/whats-on-the-test')),
    row('SAT Math · algebra, advanced math & data analysis', 'core', 40, 3, 'Built-in Desmos calculator is allowed — fluency with it is a skill.', R('Khan Academy SAT Math', 'https://www.khanacademy.org/test-prep/sat-math')),
    row('Bluebook official practice tests (adaptive)', 'practice', 24, 3, 'The only mocks that replicate module-level adaptivity.', R('College Board Bluebook app', 'https://satsuite.collegeboard.org/bluebook')),
    row('Vocabulary & expression-of-ideas drills', 'practice', 14, 2, 'High-frequency academic words appear in nearly every module.'),
  ],
  opps: [
    opp('SAT registration & test dates', 'College Board', 'https://www.collegeboard.org/', '7 dates a year · register early', 'International dates fill fast in India — book a season ahead.', true),
    opp('ACT (alternative US undergrad test)', 'ACT Inc.', 'https://www.act.org/', '6 dates a year', 'Accepted by the same universities; science section instead of adaptive modules.', false),
  ],
});

const pteAcademic = mk({
  id: 'pte-academic',
  name: 'PTE Academic',
  kind: 'international',
  group: 'Language tests',
  subtitle: 'AI-scored Speaking, Writing, Reading, Listening',
  blurb: 'Pearson’s computer-scored English test, popular for Australian and UK visas and university admission. Fully machine-scored, so test-taking technique per question type matters enormously.',
  eligibility: {
    minAge: 16,
    maxAge: 99,
    education: 'No formal education requirement',
    note: 'Accepted for Australian visas and most universities; results typically in 48 hours. Score scale 10–90.',
  },
  rows: [
    row('PTE Speaking · read aloud, repeat sentence & describe image', 'core', 22, 3, 'Fluency and pronunciation scoring — templates help only with practice.', R('Pearson PTE official resources', 'https://www.pearsonpte.com/')),
    row('PTE Writing · summarise written text & essay', 'core', 20, 2, 'Grammar, vocabulary and form all feed the AI score.', R('Pearson PTE official resources', 'https://www.pearsonpte.com/')),
    row('PTE Reading · fill-in-blanks, MCQ & re-order paragraphs', 'core', 20, 2, 'Vocabulary-in-context under strict per-question timing.', R('Pearson PTE official resources', 'https://www.pearsonpte.com/')),
    row('PTE Listening · SST, fill-blanks & highlighting incorrect words', 'core', 22, 3, 'Note-taking for Summarise Spoken Text is the make-or-break task.', R('Pearson PTE official resources', 'https://www.pearsonpte.com/')),
    row('Scored mock tests & template calibration', 'practice', 16, 3, 'Official scored practice reveals how the AI actually marks you.'),
  ],
  opps: [
    opp('PTE booking & preparation portal', 'Pearson', 'https://www.pearsonpte.com/', 'Frequent slots · results ~48h', 'Official practice tests carry the real scoring engine.', true),
    opp('IELTS Academic (visa alternative)', 'IELTS partners', 'https://ielts.org/take-a-test', 'Monthly slots', 'Human-evaluated speaking/writing if you prefer examiners.', false),
  ],
});

/* -------------------------------------------------------------------- certs */

const awsSaa = mk({
  id: 'aws-saa',
  name: 'AWS Certified Solutions Architect – Associate',
  kind: 'job',
  group: 'Certifications',
  subtitle: 'SAA-C03 · cloud architecture credential',
  blurb: 'The most recognised cloud certificate for designing resilient, secure AWS systems. Scenario questions dominate: cost, performance and fault tolerance trade-offs.',
  eligibility: {
    minAge: 16,
    maxAge: 99,
    education: 'None · 1+ year hands-on AWS experience recommended',
    note: 'No prerequisites. AWS recommends experience with core services before attempting.',
  },
  rows: [
    row('AWS IAM · users, roles, policies & security best practices', 'core', 20, 3, 'Least-privilege design appears in almost every scenario set.', R('AWS Skill Builder (free tier)', 'https://aws.amazon.com/certification/certified-solutions-architect-associate/')),
    row('EC2, storage & elasticity · compute that scales itself', 'core', 22, 3, 'Auto Scaling, ELB and instance storage versus block/object storage choices.', R('AWS free tier hands-on labs', 'https://aws.amazon.com/free/')),
    row('Databases on AWS · RDS, DynamoDB, Aurora & ElastiCache', 'core', 20, 3, 'Picking the right database shape is a whole exam domain.', R('AWS Skill Builder (free tier)', 'https://aws.amazon.com/certification/certified-solutions-architect-associate/')),
    row('VPC networking · subnets, routing, NAT & security groups', 'core', 22, 3, 'Public/private subnet design questions are guaranteed.', R('AWS free tier hands-on labs', 'https://aws.amazon.com/free/')),
    row('Resilient & loosely coupled architectures · SQS, SNS, EventBridge', 'core', 18, 2, 'Decoupling and queueing patterns for fault tolerance.', R('AWS architecture blogs', 'https://aws.amazon.com/architecture/')),
    row('Cost-optimised, secure & operationally excellent designs', 'core', 16, 2, 'The Well-Architected pillars as exam scenarios.', R('AWS Well-Architected labs', 'https://aws.amazon.com/architecture/well-architected/')),
    row('Practice exams & exam-readiness review', 'practice', 16, 3, 'Timed scenario sets expose where your trade-off judgement is weak.'),
  ],
  opps: [
    opp('AWS Certification exam booking', 'Amazon Web Services', 'https://aws.amazon.com/certification/', 'Year-round · 130 min, 65 questions', 'Online proctored or test centre; score valid 3 years.', true),
    opp('Microsoft Azure AZ-104 (parallel cloud path)', 'Microsoft', 'https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/', 'Year-round', 'Choose Azure if your target employer is Microsoft-stack.', false),
  ],
});

const ccnaExam = mk({
  id: 'ccna',
  name: 'Cisco CCNA (200-301)',
  kind: 'job',
  group: 'Certifications',
  subtitle: 'Associate-level networking credential',
  blurb: 'The entry networking certificate that still opens NOC and network-engineer doors. Exam is lab-heavy: subnetting speed and hands-on configuration are non-negotiable.',
  eligibility: {
    minAge: 16,
    maxAge: 99,
    education: 'None · foundational networking knowledge recommended',
    note: 'No prerequisites. Cisco NetAcad routes suit beginners.',
  },
  rows: [
    row('Network fundamentals · OSI, TCP/IP & cabling', 'foundation', 18, 3, 'Models, topologies and device roles underpin every later topic.', R('Cisco certification page', 'https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/associate/ccna.html')),
    row('IPv4 addressing & subnetting mastery', 'core', 20, 3, 'No topic gets more direct marks per hour studied.', R('Cisco NetAcad free courses', 'https://www.netacad.com/')),
    row('Switching · VLANs, trunks, STP & EtherChannel', 'core', 24, 3, 'The highest-weight switching domain in the blueprint.', R('Cisco Packet Tracer labs', 'https://www.netacad.com/courses/packet-tracer')),
    row('Routing essentials · static routes & intra-network forwarding', 'core', 18, 2, 'Route selection and the forwarding decision process.', R('Cisco Packet Tracer labs', 'https://www.netacad.com/courses/packet-tracer')),
    row('Wireless & IP services · WLAN, DHCP, NAT, QoS', 'core', 18, 2, 'Controllers, AP modes and the services networks run on.', R('Cisco certification page', 'https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/associate/ccna.html')),
    row('Network security · ACLs, device hardening & VPN basics', 'core', 16, 2, 'Access lists and securing management access.', R('Cisco NetAcad free courses', 'https://www.netacad.com/')),
    row('Automation & programmability · APIs, JSON basics', 'core', 10, 1, 'Small weightage; REST/agile basics only.', R('Cisco DevNet learning', 'https://developer.cisco.com/learning/')),
    row('Lab drills & timed practice exams', 'practice', 20, 3, 'CCNA punishes slow subnetting more than shallow theory.'),
  ],
  opps: [
    opp('CCNA exam booking (200-301)', 'Cisco / Pearson VUE', 'https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/associate/ccna.html', 'Year-round · 120 min', 'Valid 3 years; one exam covers all domains.', true),
  ],
});

const securityPlus = mk({
  id: 'comptia-security-plus',
  name: 'CompTIA Security+ (SY0-701)',
  kind: 'job',
  group: 'Certifications',
  subtitle: 'Vendor-neutral cybersecurity credential',
  blurb: 'The baseline cyber certificate employers filter resumes by — and a US DoD 8570 requirement. Performance-based questions mean you must actually do the tasks, not just recognise definitions.',
  eligibility: {
    minAge: 16,
    maxAge: 99,
    education: 'None · Security+ assumes Network+ level knowledge',
    note: 'CompTIA recommends 2 years of IT/security experience; Network+ first helps.',
  },
  rows: [
    row('Threats, vulnerabilities & attack indicators', 'core', 24, 3, 'Malware, phishing and social-engineering patterns with indicators.', R('CompTIA Security+ exam page', 'https://www.comptia.org/certifications/security')),
    row('Threat-actor & attack methodology foundations', 'foundation', 14, 2, 'Recon, weaponisation chain and actor motivations.', R('CompTIA Security+ exam page', 'https://www.comptia.org/certifications/security')),
    row('Security architecture & secure system design', 'core', 24, 3, 'Redundancy, segmentation, cloud and embedded security design.', R('CompTIA Security+ exam page', 'https://www.comptia.org/certifications/security')),
    row('Implementation & hardening · controls that actually deploy', 'core', 22, 3, 'Firewalls, certificates, secure protocols and hardening checklists.', R('CompTIA Security+ exam page', 'https://www.comptia.org/certifications/security')),
    row('Operations & incident response · SIEM to containment', 'core', 20, 2, 'Monitoring, alert triage and the IR lifecycle under pressure.', R('CompTIA Security+ exam page', 'https://www.comptia.org/certifications/security')),
    row('Identity, access & cryptography (PKI)', 'core', 20, 3, 'AuthN factors, SSO, hashing-vs-encryption and certificate lifecycle.', R('CompTIA Security+ exam page', 'https://www.comptia.org/certifications/security')),
    row('Governance, risk & compliance', 'core', 14, 2, 'Policies, risk matrices and regulatory frameworks.', R('CompTIA Security+ exam page', 'https://www.comptia.org/certifications/security')),
    row('Performance-based question drills & full mocks', 'practice', 18, 3, 'Simulated PBQs — drag-drop and log-analysis tasks included.'),
  ],
  opps: [
    opp('Security+ (SY0-701) booking', 'CompTIA / Pearson VUE', 'https://www.comptia.org/certifications/security', 'Year-round · 90 min, max 90 questions', 'Renewable via CEUs; counts toward DoD roles.', true),
  ],
});

const pmpExam = mk({
  id: 'pmp',
  name: 'PMP · Project Management Professional',
  kind: 'job',
  group: 'Certifications',
  subtitle: 'PMI credential · People, Process, Business Environment',
  blurb: 'The global project-management credential. Half the exam is now agile/hybrid, so waterfall-only study fails; scenario judgement beats memorised definitions.',
  eligibility: {
    minAge: 18,
    maxAge: 99,
    education: 'Degree + 35 months leading projects · or HS diploma + 60 months',
    note: 'Requires 35 hours of project-management education (can be CAPM or training). Experience is audited by PMI.',
  },
  rows: [
    row('People domain · leading teams & stakeholders', 'core', 30, 3, '42% of the exam: conflict, servant leadership, team charter.', R('PMI PMP certification page', 'https://www.pmi.org/certifications/project-management-pmp')),
    row('Process domain · predictive planning & execution', 'core', 34, 3, 'The biggest domain: scope, schedule, cost, risk, procurement.', R('PMI exam content outline (free PDF)', 'https://www.pmi.org/certifications/project-management-pmp')),
    row('Process domain · monitoring, control & closing', 'core', 22, 2, 'Earned value, change control and variance analysis.', R('PMI exam content outline (free PDF)', 'https://www.pmi.org/certifications/project-management-pmp')),
    row('Business environment · governance & compliance', 'core', 12, 1, '8% weightage, but easy marks: charters, benefits, compliance.', R('PMI PMP certification page', 'https://www.pmi.org/certifications/project-management-pmp')),
    row('Agile & hybrid delivery · ceremonies, backlog & velocity', 'core', 24, 3, 'Roughly half the questions now sit in agile/hybrid contexts.', R('PMI agile practice guide resources', 'https://www.pmi.org/certifications/project-management-pmp')),
    row('Full 180-question mocks & application review', 'practice', 20, 3, 'Exam stamina plus a clean experience application submission.'),
  ],
  opps: [
    opp('PMP application & exam (PMI)', 'PMI', 'https://www.pmi.org/certifications/project-management-pmp', 'Year-round · 230 min, 180 questions', 'Application reviewed before scheduling; valid 3 years.', true),
  ],
});

const cfaLevel1 = mk({
  id: 'cfa-level-1',
  name: 'CFA Level I',
  kind: 'job',
  group: 'Certifications',
  subtitle: 'Charter pathway · Level I of III (CFA Institute)',
  blurb: 'The first rung of the CFA charter sought by equity research, portfolio and banking roles. Ethics is drilled inside every topic area — and it is also a Level I section of its own.',
  eligibility: {
    minAge: 18,
    maxAge: 99,
    education: 'Bachelor’s degree (or final-year student) · or 4 years’ work experience',
    note: 'Enrolment opens ~9 months before each window; practical-skills modules are required from Level I.',
  },
  rows: [
    row('Quantitative methods · time value, statistics & probability', 'foundation', 22, 3, 'Discounting maths underpins nearly every later topic.', R('CFA Institute program page', 'https://www.cfainstitute.org/programs/cfa-program')),
    row('Economics · demand, macro policy & FX', 'core', 18, 2, 'Micro/macro frameworks applied to investment scenarios.', R('CFA Institute program page', 'https://www.cfainstitute.org/programs/cfa-program')),
    row('Financial statement analysis · IFRS reporting & ratios', 'core', 30, 3, 'The largest Level I topic area — reading statements critically.', R('CFA Institute curriculum resources', 'https://www.cfainstitute.org/programs/cfa-program')),
    row('Corporate issuers · capital structure & governance', 'core', 14, 2, 'Financing choices and their statement effects.', R('CFA Institute curriculum resources', 'https://www.cfainstitute.org/programs/cfa-program')),
    row('Equity investments · market efficiency & valuation basics', 'core', 18, 2, 'DDM and multiple-based valuation at Level I depth.', R('CFA Institute program page', 'https://www.cfainstitute.org/programs/cfa-program')),
    row('Fixed income · bonds, yield curves & duration', 'core', 18, 3, 'Bond pricing maths is formula-dense and heavily tested.', R('CFA Institute curriculum resources', 'https://www.cfainstitute.org/programs/cfa-program')),
    row('Derivatives & alternative investments', 'core', 16, 2, 'Forwards, futures, options basics; hedge funds and real assets.', R('CFA Institute program page', 'https://www.cfainstitute.org/programs/cfa-program')),
    row('Portfolio management, ethics & practice-question drilling', 'practice', 24, 3, 'Ethics vignettes plus thousands of candidate questions — volume is the strategy.', R('CFA Institute practice questions', 'https://www.cfainstitute.org/programs/cfa-program')),
  ],
  opps: [
    opp('CFA exam windows & enrolment', 'CFA Institute', 'https://www.cfainstitute.org/programs/cfa-program', '3 windows a year (Level I)', 'Enrol early — curriculum access and mock exams unlock on enrolment.', true),
    opp('ACCA (alternative accounting route)', 'ACCA', 'https://www.accaglobal.com/', 'Quarterly sessions', '13-paper pathway into accounting/finance roles.', false),
  ],
});

const azureAz104 = mk({
  id: 'azure-az104',
  name: 'Microsoft Azure Administrator (AZ-104)',
  kind: 'job',
  group: 'Certifications',
  subtitle: 'Azure administration credential',
  blurb: 'The Azure counterpart to AWS SAA: identities, governance, networking, compute and monitoring. Microsoft Learn paths are free and official — the whole syllabus can be done without paying for courses.',
  eligibility: {
    minAge: 16,
    maxAge: 99,
    education: 'None · basic Azure experience recommended',
    note: 'Microsoft recommends hands-on experience with identities, networking and VMs first.',
  },
  rows: [
    row('Microsoft Entra ID · users, groups, MFA & conditional access', 'core', 20, 3, 'Identity is the control plane for everything else in Azure.', R('Microsoft Learn · AZ-104 path', 'https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/')),
    row('Governance · RBAC, Azure Policy, tags & resource locks', 'core', 16, 2, 'Who can do what, where — asked from every angle.', R('Microsoft Learn · AZ-104 path', 'https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/')),
    row('Virtual networks · VNet, subnets, NSGs & peering', 'core', 22, 3, 'Hub-spoke and secure connectivity scenarios.', R('Microsoft Learn · AZ-104 path', 'https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/')),
    row('VMs & storage accounts · disks, snapshots, tiers', 'core', 20, 3, 'Compute sizing, availability sets/zones and storage redundancy.', R('Microsoft Learn · AZ-104 path', 'https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/')),
    row('App Service & containers · Web Apps, ACI & AKS basics', 'core', 14, 2, 'PaaS hosting and container-instance decisions.', R('Microsoft Learn · AZ-104 path', 'https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/')),
    row('Monitoring · Azure Monitor, metrics, alerts & Log Analytics', 'core', 12, 2, 'Diagnosing before you can fix — a recurring exam theme.', R('Microsoft Learn · AZ-104 path', 'https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/')),
    row('Backup & disaster recovery · Recovery Services vaults', 'core', 10, 1, 'Backup policies, site recovery and file-share sync.', R('Microsoft Learn · AZ-104 path', 'https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/')),
    row('Hands-on labs & official practice assessment', 'practice', 16, 3, 'AZ-104 rewards portal fluency; labs beat reading alone.'),
  ],
  opps: [
    opp('AZ-104 exam booking', 'Microsoft / Pearson VUE', 'https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/', 'Year-round · 120 min class', 'Valid 1 year renewable free via annual renewal assessment.', true),
  ],
});

/* ------------------------------------------------------- govt + teaching */

const ctetTeacher = mk({
  id: 'ctet',
  name: 'CTET · Teacher (Paper 1 & 2)',
  kind: 'govt',
  group: 'Teaching',
  subtitle: 'Eligibility for KVS, DSSSB & state teacher posts',
  blurb: 'CTET is the mandatory eligibility test for central-government school teaching (Classes 1–8). It is pedagogy-heavy: knowing the subject is only half the paper — knowing how children learn is the other half.',
  eligibility: {
    minAge: 17,
    maxAge: 99,
    education: 'Paper 1: 12th (50%) + D.El.Ed · Paper 2: Graduation (50%) + B.Ed',
    note: 'CTET itself is only eligibility — actual appointment is through KVS/DSSSB/state recruitments. Check the CBSE CTET notification.',
  },
  rows: [
    row('Child development & pedagogy · learning theories to inclusion', 'core', 45, 3, 'The largest scoring area in both papers and pure pedagogy concepts.', R('CBSE CTET official site', 'https://ctet.nic.in/')),
    row('Language 1 · comprehension, grammar & pedagogy (English/Hindi)', 'core', 30, 3, 'Fact-dense language plus how languages are actually taught.', R('CBSE CTET syllabus', 'https://ctet.nic.in/')),
    row('Language 2 · second language & classroom pedagogy', 'core', 30, 2, 'Mirrors Language 1 at Class 6–8 depth for Paper 2.', R('CBSE CTET syllabus', 'https://ctet.nic.in/')),
    row('Mathematics · Class 1–8 concepts & teaching methods', 'core', 40, 3, 'School maths taught the NCERT way, not shortcut tricks.', R('NCERT textbooks', 'https://ncert.nic.in/textbook.php')),
    row('EVS & Social Studies · Class 1–8 concepts and pedagogy', 'core', 35, 2, 'EVS for Paper 1, SST for Paper 2 — concept-plus-pedagogy mix.', R('NCERT textbooks', 'https://ncert.nic.in/textbook.php')),
    row('Science · Class 6–8 concepts and pedagogy (Paper 2)', 'core', 30, 2, 'For the Paper 2 Maths & Science option.', R('NCERT Class 6–8 Science', 'https://ncert.nic.in/textbook.php')),
    row('Previous CTET papers & mock tests', 'practice', 30, 3, 'CTET repeats concept framing year after year.', R('CBSE CTET archives', 'https://ctet.nic.in/')),
    row('After CTET · KVS, DSSSB & state teacher recruitments', 'portfolio', 10, 2, 'Eligibility converts to a job only through the recruiting body’s exam/interview.', R('KVS / DSSSB recruitment pages', 'https://kvsangathan.nic.in/')),
  ],
  opps: [
    opp('CTET notification (CBSE)', 'CBSE', 'https://ctet.nic.in/', 'Twice a year · July & December cycles', 'Official syllabus, eligibility and application dates.', true),
    opp('KVS teacher recruitment', 'Kendriya Vidyalaya Sangathan', 'https://kvsangathan.nic.in/', 'Annual-ish cycles', 'PRT/TGT/PGT posts — CTET mandatory for PRT.', true),
  ],
});

const sbiPo = mk({
  id: 'sbi-po',
  name: 'SBI PO · Probationary Officer',
  kind: 'govt',
  group: 'Banking & regulators',
  subtitle: 'Prelims + Mains + Psychometric/GD/Interview',
  blurb: 'State Bank of India hires the country’s largest bank-officer batch. Prelims is speed-based; mains adds General/Economy awareness and descriptive writing, on top of a psychometric test most banks skip.',
  eligibility: {
    minAge: 21,
    maxAge: 30,
    education: 'Bachelor’s degree in any discipline',
    note: 'Final-year students can apply. Category relaxations apply — check the SBI notification.',
  },
  rows: [
    row('SBI Prelims · English, quant & reasoning speed sets', 'core', 55, 3, 'Qualifying round with sectional cut-offs — speed is the skill.', R('SBI careers portal', 'https://sbi.co.in/web/careers')),
    row('SBI Mains · data interpretation & advanced reasoning', 'core', 45, 3, 'Puzzle-heavy reasoning and DI at mains difficulty.', R('SBI careers portal', 'https://sbi.co.in/web/careers')),
    row('SBI Mains · quantitative aptitude & English depth', 'core', 40, 2, 'Advanced arithmetic plus reading comprehension and cloze.', R('SBI previous papers', 'https://sbi.co.in/web/careers')),
    row('General awareness · economy, banking & current affairs', 'core', 40, 3, 'The mains differentiator — last 4–5 months carry most marks.', R('RBI & PIB updates', 'https://pib.gov.in/')),
    row('Descriptive writing · essay & letter (mains)', 'practice', 20, 2, 'Typed essay/letter evaluation in the mains paper.', R('SBI previous papers', 'https://sbi.co.in/web/careers')),
    row('Psychometric test, GD & interview preparation', 'portfolio', 18, 2, 'SBI’s extra psychometric stage rewards honest, consistent answers.', R('SBI careers portal', 'https://sbi.co.in/web/careers')),
  ],
  opps: [
    opp('SBI PO notification', 'State Bank of India', 'https://sbi.co.in/web/careers', 'Annual cycle · check dates', 'Vacancies, exam pattern and eligibility in one notice.', true),
    opp('IBPS PO (parallel banking route)', 'IBPS', 'https://www.ibps.in/', 'Annual cycle', 'Same officer pathway across 11 public-sector banks.', false),
  ],
});

const ndaExam = mk({
  id: 'nda',
  name: 'NDA & NA · Tri-Services Entry (12th)',
  kind: 'govt',
  group: 'Defence & services',
  subtitle: 'UPSC written (Maths + GAT) + SSB · for Class 12 students',
  blurb: 'The entry right after Class 12 into the National Defence Academy — Army, Navy and Air Force cadets train together before commissioning. Maths is compulsory and carries a full 300-mark paper.',
  eligibility: {
    minAge: 16.5,
    maxAge: 19.5,
    education: 'Class 12 pass (Physics, Chemistry & Maths for Air Force/Navy)',
    note: 'Unmarried status and physical standards apply. Verify in the UPSC notification.',
  },
  rows: [
    row('NDA Maths · Class 11–12 algebra, calculus & vectors', 'core', 70, 3, 'A full 300-mark paper from the Class 11–12 syllabus — the make-or-break subject.', R('NCERT Class 11–12 Maths', 'https://ncert.nic.in/textbook.php')),
    row('GAT English · grammar, vocabulary & comprehension', 'core', 35, 2, 'The most predictable GAT section; a scoring 200-mark head start.', R('NCERT English + UPSC papers', 'https://upsc.gov.in/')),
    row('GAT General Knowledge · physics, chemistry & biology', 'core', 45, 3, 'Class 9–12 science at conceptual depth, not just facts.', R('NCERT Science (6–12)', 'https://ncert.nic.in/textbook.php')),
    row('GAT Social Studies · history, polity & geography', 'core', 40, 2, 'Same base as CDS GK, tuned to school-level depth.', R('NCERT Social Science', 'https://ncert.nic.in/textbook.php')),
    row('GAT Current affairs & defence awareness', 'core', 20, 2, 'Last-six-months defence, awards and national news.', R('PIB defence releases', 'https://pib.gov.in/')),
    row('SSB · screening, psychology, GTO & interview', 'practice', 25, 3, 'Five-day testing where officer-like qualities decide final merit.', R('Indian Army official entry pages', 'https://www.joinindianarmy.nic.in/')),
  ],
  opps: [
    opp('NDA/NA notification (UPSC)', 'UPSC', 'https://upsc.gov.in/', 'Twice a year · April & September cycles', 'Academy-wise eligibility, physical standards and dates.', true),
    opp('10+2 B.Tech Cadet Entry (Navy/Army TES)', 'Indian Navy / Army', 'https://www.joinindiannavy.nic.in/', 'Annual cycles', 'Direct technical entries for PCM students.', false),
  ],
});

const rrbAlp = mk({
  id: 'rrb-alp',
  name: 'RRB ALP / Technician · Railways',
  kind: 'govt',
  group: 'Railways',
  subtitle: 'CBT 1 + CBT 2 + CBAT · loco pilot & technician posts',
  blurb: 'Indian Railways’ largest technical intake: Assistant Loco Pilot and Technician posts through RRB computer-based tests. After CBT 2, ALP aspirants face a Computer Based Aptitude Test — a very different skill.',
  eligibility: {
    minAge: 18,
    maxAge: 30,
    education: 'Class 10 + ITI (trade) / Diploma / B.E. for ALP · Class 10 + ITI for Technician',
    note: 'Trade eligibility is post-specific and notified in the CEN. Eye-sight standards apply for ALP.',
  },
  rows: [
    row('CBT 1 · mathematics & mental ability', 'core', 40, 3, 'Class 10 maths and reasoning at speed — the qualifying gate.', R('RRB official CEN notifications', 'https://www.rrbcdg.gov.in/')),
    row('CBT 1 · general science, GK & current affairs', 'core', 40, 2, 'Class 10 science plus railway/current awareness basics.', R('NCERT Class 10 Science', 'https://ncert.nic.in/textbook.php')),
    row('CBT 2 · maths, physics & chemistry depth', 'core', 45, 3, 'Greater depth than CBT 1, with physics/chemistry weightage.', R('NCERT Class 11–12 (selected)', 'https://ncert.nic.in/textbook.php')),
    row('CBT 2 · basic science, computer & trade basics', 'core', 35, 2, 'Trade-theory portion mapped to your ITI/diploma trade.', R('RRB CEN trade syllabus', 'https://www.rrbcdg.gov.in/')),
    row('CBAT · computer-based aptitude test drills', 'practice', 20, 3, 'Memory, perception and speed tests unique to ALP selection.', R('RRB practice material', 'https://www.rrbcdg.gov.in/')),
    row('Document verification & medical preparation', 'portfolio', 8, 1, 'Vision and health standards eliminate more ALP candidates than marks do.', R('RRB official notices', 'https://www.rrbcdg.gov.in/')),
  ],
  opps: [
    opp('RRB ALP/Technician CEN notification', 'Railway Recruitment Board', 'https://www.rrbcdg.gov.in/', 'Irregular mega-cycles · watch CEN releases', 'Vacancies by zone/trade, pattern and eligibility.', true),
    opp('RRB NTPC (other railway entry)', 'Railway Recruitment Board', 'https://www.rrbcdg.gov.in/', 'Irregular cycles', 'Graduate/undergraduate railway posts.', false),
  ],
});

/* --------------------------------------------------------- private IT jobs */

const dataEngineer = mk({
  id: 'data-engineer',
  name: 'Data Engineer',
  kind: 'job',
  group: 'Private · data',
  subtitle: 'Pipelines, warehouses & reliable data platforms',
  blurb: 'Data engineers build the pipelines analysts and scientists trust. SQL depth plus one orchestrator (Airflow/dbt) and one lake/warehouse pattern is the employable core.',
  rows: [
    row('Advanced SQL & data modelling · star schemas that scale', 'foundation', 30, 3, 'Modelling decisions here silently decide every downstream report’s correctness.', R('Mode SQL tutorial', 'https://mode.com/sql-tutorial')),
    row('Python for pipelines · APIs, files & orchestration basics', 'core', 25, 3, 'The glue language for ingestion, validation and API pulls.', R('Apache Airflow docs', 'https://airflow.apache.org/docs/apache-airflow/stable/')),
    row('ETL vs ELT · batch, CDC & streaming concepts', 'core', 22, 3, 'Choosing batch vs streaming is the first architecture decision in interviews.', R('dbt Learn (free)', 'https://docs.getdbt.com/')),
    row('Apache Spark · DataFrames, partitioning & performance', 'core', 30, 2, 'When pandas runs out of memory, Spark is the answer interviews expect.', R('Apache Spark documentation', 'https://spark.apache.org/docs/latest/')),
    row('Airflow & dbt · scheduled, tested transformations', 'core', 28, 3, 'The modern DE stack pairing: orchestrate with Airflow, transform with dbt.', R('dbt Learn (free)', 'https://docs.getdbt.com/')),
    row('Data warehouses · Snowflake, BigQuery & Redshift patterns', 'core', 24, 2, 'Columnar warehouses and cost controls employers actually run.', R('Snowflake & BigQuery docs', 'https://docs.snowflake.com/en/user-guide/intro')),
    row('Data quality, lineage & pipeline observability', 'core', 16, 2, 'Checks employers love: tests, freshness SLAs and failure alerts.', R('dbt testing docs', 'https://docs.getdbt.com/docs/building-a-dbt-project/tests')),
    row('Capstone pipeline · source to warehouse to dashboard', 'portfolio', 22, 3, 'One visible end-to-end pipeline beats five tool certificates.', R('Kaggle datasets', 'https://www.kaggle.com/datasets')),
  ],
  opps: [
    opp('dbt Learn & community tracks', 'dbt Labs', 'https://docs.getdbt.com/', 'Free · always open', 'Official hands-on analytics-engineering path.', false),
    opp('Databricks free platform trials', 'Databricks', 'https://www.databricks.com/learn', 'Free tier', 'Spark/Delta Lake practice in a real workspace.', false),
  ],
});

const devopsEngineer = mk({
  id: 'devops-engineer',
  name: 'DevOps Engineer',
  kind: 'job',
  group: 'Private · cloud & ops',
  subtitle: 'Pipelines, containers & infrastructure as code',
  blurb: 'DevOps/SRE roles automate everything between commit and production. Hiring is mostly mid-level: prove it with a deployed 3-tier app, pipelines and one infra-as-code project.',
  rows: [
    row('Linux administration for ops · users, permissions, services', 'foundation', 20, 3, 'Every pipeline eventually breaks in a shell — fluency here is assumed.', R('Linux Journey', 'https://linuxjourney.com/')),
    row('Git & CI/CD pipelines · GitHub Actions end-to-end', 'core', 26, 3, 'Build-test-deploy automation is the daily core of the role.', R('GitHub Actions docs', 'https://docs.github.com/en/actions')),
    row('Docker · images, compose & registries', 'core', 20, 3, 'Containerising is table stakes before Kubernetes.', R('Docker docs & labs', 'https://docs.docker.com/get-started/')),
    row('Kubernetes essentials · pods, services, troubleshooting', 'core', 30, 3, 'Deploying is basic; debugging a failing pod is the interview.', R('Kubernetes official docs', 'https://kubernetes.io/docs/home/')),
    row('Terraform · infrastructure as code fundamentals', 'core', 24, 2, 'IaC replaces console-clicking in every serious team.', R('HashiCorp Terraform tutorials', 'https://developer.hashicorp.com/terraform/tutorials')),
    row('Cloud for DevOps · AWS/Azure core services in practice', 'core', 22, 2, 'Networking, IAM and cost basics on one provider, deeply.', R('AWS free tier labs', 'https://aws.amazon.com/free/')),
    row('Monitoring, logging & incident basics · Prometheus & Grafana', 'core', 18, 2, 'Dashboards and alerts are the observable half of reliability.', R('Prometheus documentation', 'https://prometheus.io/docs/')),
    row('Capstone · deploy a 3-tier app with full pipelines', 'portfolio', 20, 3, 'One deployed system with CI, containers and IaC beats tool lists.', R('GitHub Actions docs', 'https://docs.github.com/en/actions')),
  ],
  opps: [
    opp('AWS Certified DevOps Engineer – Professional', 'Amazon Web Services', 'https://aws.amazon.com/certification/certified-devops-engineer-professional/', 'Year-round', 'Senior-level signal once you have 2+ years in role.', false),
    opp('Certified Kubernetes Application Developer (CKAD)', 'Linux Foundation', 'https://www.cncf.io/certification/cka/', 'Year-round · performance-based', 'Hands-on kubectl exam prized by employers.', false),
  ],
});

const salesforceDev = mk({
  id: 'salesforce-developer',
  name: 'Salesforce Developer',
  kind: 'job',
  group: 'Private · platforms',
  subtitle: 'Apex, Lightning & Flows on the CRM platform',
  blurb: 'India’s IT-services giants run some of the world’s largest Salesforce practices. Trailhead makes learning free; Platform Developer I plus one deployed org project is the entry ticket.',
  rows: [
    row('Salesforce org, Lightning & Trailhead fundamentals', 'foundation', 18, 3, 'Navigation, objects and the Lightning app model before code.', R('Trailhead (free)', 'https://trailhead.salesforce.com/')),
    row('Apex programming · triggers, classes & SOQL/SOSL', 'core', 35, 3, 'The server-side language behind most customisations.', R('Trailhead Apex modules', 'https://trailhead.salesforce.com/')),
    row('Lightning Web Components · UI that reps actually use', 'core', 30, 3, 'Modern Salesforce UI is LWC built with web standards.', R('Trailhead LWC modules', 'https://trailhead.salesforce.com/')),
    row('Flows & automation · record-triggered, screen & scheduled', 'core', 24, 2, 'Declarative automation employers expect before custom code.', R('Trailhead Flow modules', 'https://trailhead.salesforce.com/')),
    row('Data model, security & sharing · OWD, roles, profiles', 'core', 22, 3, 'Sharing rules decide real-world bugs more than code does.', R('Trailhead security modules', 'https://trailhead.salesforce.com/')),
    row('Integrations · REST callouts, named credentials & Platform Events', 'core', 20, 2, 'Connecting Salesforce to billing, marketing and support systems.', R('Salesforce developer docs', 'https://developer.salesforce.com/docs')),
    row('Testing & deployment · Apex tests, SFDX & change sets', 'core', 16, 2, '75% coverage rules and modern DX deployments in interviews.', R('Trailhead DevOps modules', 'https://trailhead.salesforce.com/')),
    row('Platform Developer I practice & Trailhead projects', 'practice', 22, 3, 'Trailhead superbadges plus timed PD1 practice exams.', R('Trailhead superbadges', 'https://trailhead.salesforce.com/')),
  ],
  opps: [
    opp('Salesforce certification exams (PD I/II)', 'Salesforce', 'https://www.salesforce.com/in/certifications/', 'Year-round · online proctored', 'PDI is the fresher filter; PDII for experienced devs.', true),
    opp('Trailhead career paths (free)', 'Salesforce Trailhead', 'https://trailhead.salesforce.com/', 'Free · always open', 'Role-based learning paths with hands-on orgs.', false),
  ],
});

const servicenowDev = mk({
  id: 'servicenow-developer',
  name: 'ServiceNow Developer',
  kind: 'job',
  group: 'Private · platforms',
  subtitle: 'ITSM platform customisation (CSA pathway)',
  blurb: 'ServiceNow powers IT operations at most large enterprises, and Indian services firms staff huge practices for it. The CSA cert plus a personal developer instance is the standard entry.',
  rows: [
    row('ServiceNow platform & ITSM fundamentals · instances & navigation', 'foundation', 16, 3, 'Instances, navigator and the incident/problem/change story first.', R('ServiceNow Developer portal', 'https://developer.servicenow.com/')),
    row('Tables, forms & dictionaries · data modelling on SNOW', 'core', 18, 3, 'Extending task tables correctly is the platform’s core skill.', R('ServiceNow product docs', 'https://www.servicenow.com/products/it-service-management.html')),
    row('Client scripts, UI policies & business rules', 'core', 24, 3, 'Where most customisation behaviour actually lives.', R('ServiceNow Developer portal', 'https://developer.servicenow.com/')),
    row('Flow Designer & workflows · approvals that actually work', 'core', 22, 2, 'Modern automation replacing legacy workflows.', R('ServiceNow Developer portal', 'https://developer.servicenow.com/')),
    row('Script includes, REST & integrations', 'core', 20, 2, 'Server-side JS and connecting external systems.', R('ServiceNow product docs', 'https://www.servicenow.com/products/it-service-management.html')),
    row('CSA certification prep · domain blueprint & practice', 'practice', 30, 3, 'Certified System Administrator — the fresher hiring filter.', R('ServiceNow learning paths', 'https://developer.servicenow.com/')),
  ],
  opps: [
    opp('Free Personal Developer Instance (PDI)', 'ServiceNow', 'https://developer.servicenow.com/', 'Free · renew instance periodically', 'Your own hands-on ServiceNow org for practice.', false),
    opp('CSA exam booking', 'ServiceNow / Kryterion', 'https://www.servicenow.com/certification/', 'Year-round', 'Valid 2 years; CIS exams follow for specialisation.', true),
  ],
});

// Excel users get Power BI as the shortest credible first step, not SQL.
dataAnalyst.topics.find((t) => t.name.startsWith('Power BI'))!.bridge =
  'Excel · formulas, lookups, pivot tables';

export const TARGETS: Target[] = [
  class12science,
  class12commerce,
  class11Pcm,
  class11Pcb,
  class12Pcb,
  class11Commerce,
  class11Humanities,
  class12Humanities,
  btechSem,
  gateCse,
  placement,
  aptitude,
  sscCgl,
  sscChsl,
  ibpsPo,
  rrbNtpc,
  upscPrelims,
  dataAnalyst,
  sde,
  fullstack,
  aiMl,
  cyber,
  ugcNet,
  rbiGradeB,
  cdsExam,
  afcatExam,
  catExam,
  clatExam,
  neetPg,
  drdoScientist,
  ieltsAcademic,
  toeflIbt,
  greGeneral,
  gmatFocus,
  satExam,
  pteAcademic,
  awsSaa,
  ccnaExam,
  securityPlus,
  pmpExam,
  cfaLevel1,
  azureAz104,
  ctetTeacher,
  sbiPo,
  ndaExam,
  rrbAlp,
  dataEngineer,
  devopsEngineer,
  salesforceDev,
  servicenowDev,
];

export const KIND_META: Record<Target['kind'], { label: string; hint: string }> = {
  school: { label: 'School', hint: 'Class 11 & 12, all boards' },
  college: { label: 'College', hint: 'Semesters, GATE, MBA & law entrances' },
  govt: { label: 'Government exams', hint: 'SSC, banking, UPSC, defence, research' },
  job: { label: 'Private jobs & certs', hint: 'Technical rounds, portfolios & certifications' },
  international: { label: 'International & abroad', hint: 'IELTS, TOEFL, GRE, GMAT, SAT, PTE' },
};

export const STAGES = [
  { id: 'school-11-12', label: 'School · class 11–12' },
  { id: 'college', label: 'College / B.Tech' },
  { id: 'diploma', label: 'Diploma / polytechnic' },
  { id: 'pg', label: 'M.Tech / post-grad' },
  { id: 'working', label: 'Working professional' },
  { id: 'abroad', label: 'Study / work abroad' },
  { id: 'other', label: 'Something else' },
] as const;

