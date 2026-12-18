import type { Topic } from '../lib/types';

/**
 * Real chapter lists for every topic in the catalogue.
 * Keys are the exact topic names used in `catalogue.ts`.
 * Each entry is the actual syllabus of that topic — not generic steps.
 */
export const CHAPTERS: Record<string, string[]> = {
  /* ------------------------------------------------------ class 12 · science */

  'Physics · full syllabus': [
    'Units, dimensions and measurement',
    'Motion in a straight line',
    'Motion in a plane (projectile, circular motion)',
    'Laws of motion and friction',
    'Work, energy and power',
    'System of particles and rotational motion',
    'Gravitation',
    'Mechanical properties of solids and fluids',
    'Thermal properties of matter and calorimetry',
    'Thermodynamics',
    'Kinetic theory of gases',
    'Oscillations (SHM, pendulums)',
    'Waves and sound',
    'Electrostatics and capacitance',
    'Current electricity',
    'Moving charges and magnetism',
    'Electromagnetic induction and alternating current',
    'Electromagnetic waves',
    'Ray optics and optical instruments',
    'Wave optics (interference, diffraction, polarisation)',
    'Dual nature of matter and radiation',
    'Atoms and nuclei',
    'Semiconductor devices and logic gates',
  ],

  'Chemistry · physical, organic, inorganic': [
    'Some basic concepts of chemistry (mole concept)',
    'Structure of atom and quantum numbers',
    'Periodic classification and trends',
    'Chemical bonding and molecular structure',
    'States of matter and gaseous laws',
    'Thermodynamics and thermochemistry',
    'Equilibrium (ionic and chemical)',
    'Redox reactions',
    'Solutions and colligative properties',
    'Electrochemistry',
    'Chemical kinetics',
    'Surface chemistry',
    'p-Block elements (groups 13–18)',
    'd- and f-Block elements',
    'Coordination compounds',
    'Haloalkanes and haloarenes',
    'Alcohols, phenols and ethers',
    'Aldehydes, ketones and carboxylic acids',
    'Amines and diazonium salts',
    'Biomolecules and polymers',
    'Practical organic chemistry and exam papers',
  ],

  'Maths · calculus, algebra, vectors': [
    'Relations and functions',
    'Inverse trigonometric functions',
    'Matrices',
    'Determinants',
    'Continuity and differentiability',
    'Applications of derivatives (tangents, maxima–minima)',
    'Indefinite and definite integrals',
    'Applications of integrals (area)',
    'Differential equations',
    'Vector algebra',
    'Three-dimensional geometry',
    'Linear programming',
    'Probability (conditional, Bayes, distributions)',
  ],

  'English · core course': [
    'Reading comprehension (unseen passages)',
    'Note-making, summarising and annotation',
    'Notice, poster and invitation writing',
    'Letters (formal, business, editor)',
    'Article, report and speech writing',
    'Flamingo — prose chapters',
    'Flamingo — poetry',
    'Vistas — supplementary chapters',
    'Grammar, editing and omission',
    'Literature extract-based questions',
  ],

  'Board paper practice · 5 years + sample': [
    'Latest CBSE sample paper walkthrough',
    'Previous 5 years board papers',
    'Case-study and competency-based questions',
    'Marking scheme and step-wise scoring',
    'Presentation, diagram labelling and neatness',
    'Timed full-paper attempts with self-check',
  ],

  'Entrance prep · JEE / NEET selected chapters': [
    'High-weightage physics chapters list',
    'High-weightage chemistry chapters list',
    'Maths chapters (JEE) / Biology chapters (NEET)',
    'Previous-year question sets chapter-wise',
    'Speed drills on numericals and MCQs',
    'Mock tests and error log',
    'Revision of weak chapters only',
  ],

  /* ----------------------------------------------------- class 12 · commerce */

  'Accountancy · partnership, company accounts': [
    'Fundamentals of partnership (P&L appropriation)',
    'Goodwill valuation',
    'Change in profit-sharing ratio',
    'Admission of a partner',
    'Retirement and death of a partner',
    'Dissolution of a partnership firm',
    'Accounting for share capital',
    'Issue and redemption of debentures',
    'Financial statements of a company',
    'Financial statement analysis',
    'Ratio analysis',
    'Cash flow statement',
    'Comparative and common-size statements',
  ],

  'Economics · micro, macro, Indian economy': [
    'Introduction to microeconomics',
    'Theory of consumer behaviour',
    'Production and cost',
    'Forms of market and price determination',
    'Simple applications of demand and supply',
    'National income and aggregates',
    'Money and banking (RBI, credit creation)',
    'Determination of income and employment',
    'Government budget and the economy',
    'Balance of payments and exchange rate',
    'Indian economy 1950–90',
    'LPG reforms since 1991',
    'Human capital formation',
    'Rural development and employment',
    'Infrastructure and sustainable development',
  ],

  'Business Studies · management, marketing': [
    'Nature and significance of management',
    'Principles of management (Taylor, Fayol)',
    'Business environment',
    'Planning',
    'Organising (structure, delegation, decentralisation)',
    'Staffing and recruitment',
    'Directing (motivation, leadership, communication)',
    'Controlling',
    'Financial management (capital structure, dividend)',
    'Financial markets and instruments',
    'Marketing management (mix, branding, pricing)',
    'Consumer protection and rights',
  ],

  'Applied Maths / Maths': [
    'Numbers, indices and logarithms',
    'Sets and relations',
    'Functions and graphs',
    'Matrices and determinants',
    'Derivatives and applications',
    'Integrals and applications',
    'Probability and Bayes theorem',
    'Linear programming',
    'Financial mathematics (interest, annuity)',
  ],

  'Board papers · 5 years + sample': [
    'CBSE sample paper walkthrough',
    'Previous 5 years board papers',
    'Case-study and assertion–reason questions',
    'Marking scheme and presentation marks',
    'Timed attempts and self-evaluation',
  ],

  /* ------------------------------------------------------------ btech semester */

  'DSA · arrays to graphs': [
    'Time and space complexity (Big-O)',
    'Arrays and strings',
    'Linked lists (single, double, circular)',
    'Stacks and queues',
    'Recursion and backtracking',
    'Binary trees and traversal',
    'Binary search trees',
    'Heaps and priority queues',
    'Hashing and collision handling',
    'Sorting algorithms',
    'Graphs: BFS, DFS',
    'Shortest paths and minimum spanning tree',
    'Greedy and dynamic programming',
    'Tries and advanced strings',
  ],

  'DBMS · normalisation, SQL, transactions': [
    'ER model and conversion to relations',
    'Relational model and keys',
    'Relational algebra',
    'Functional dependencies',
    'Normalisation (1NF to BCNF)',
    'SQL: SELECT, WHERE, ORDER BY',
    'SQL: joins and set operations',
    'SQL: aggregates, GROUP BY, HAVING',
    'Subqueries, views and CTEs',
    'Indexing and B/B+ trees',
    'Transactions and ACID properties',
    'Concurrency control and locking',
    'Recovery and checkpointing',
    'File organisation and storage',
  ],

  'Operating Systems · processes, memory, scheduling': [
    'OS structure and system calls',
    'Processes and threads',
    'CPU scheduling algorithms',
    'Process synchronisation and semaphores',
    'Classic synchronisation problems',
    'Deadlocks (detection, avoidance, prevention)',
    'Memory management and contiguous allocation',
    'Paging and segmentation',
    'Virtual memory and page replacement',
    'Thrashing and working set',
    'File systems and directory structure',
    'Disk scheduling',
    'I/O systems and protection',
  ],

  'Computer Networks · layers, TCP/IP, routing': [
    'OSI and TCP/IP reference models',
    'Physical and data-link layer',
    'Ethernet, MAC and framing',
    'IPv4 addressing and subnetting',
    'IPv6 basics',
    'Routing algorithms (distance-vector, link-state)',
    'TCP and UDP',
    'Flow and congestion control',
    'DNS, HTTP and application protocols',
    'Network security and firewalls',
  ],

  'OOP · classes, inheritance, polymorphism': [
    'Classes and objects',
    'Constructors and destructors',
    'Encapsulation and access modifiers',
    'Inheritance types',
    'Polymorphism (overloading, overriding)',
    'Abstraction and interfaces',
    'Abstract classes',
    'Templates, generics and collections',
    'Exception handling',
    'File handling and streams',
    'Static, final and constants',
    'OOP design principles (SOLID)',
  ],

  'Discrete Maths / probability': [
    'Propositional and predicate logic',
    'Sets, relations and functions',
    'Counting and permutations–combinations',
    'Recurrence relations',
    'Generating functions',
    'Graph theory basics',
    'Trees and spanning trees',
    'Boolean algebra',
    'Probability axioms',
    'Conditional probability and Bayes theorem',
    'Random variables and distributions',
  ],

  'Lab records & assignments': [
    'Data structures lab programs',
    'DBMS lab queries and schemas',
    'OS lab (shell, scheduling, memory)',
    'Networks lab (packet capture, sockets)',
    'OOP lab programs',
    'Record format and observation tables',
    'Viva questions per lab',
  ],

  'Previous papers · timed': [
    'Previous 5 years university papers',
    'Topic-wise question mapping',
    'Time management per section',
    'Repeated questions list',
    'Error log and revision list',
  ],

  /* ------------------------------------------------------------------ GATE CSE */

  'Algorithms & data structures': [
    'Asymptotic analysis and recurrence solving',
    'Arrays, strings and pointers',
    'Linked lists',
    'Stacks and queues',
    'Trees and tree traversals',
    'BST, AVL and balanced trees',
    'Heaps and heap sort',
    'Hashing',
    'Graphs: BFS, DFS, connectivity',
    'Shortest paths (Dijkstra, Bellman-Ford, Floyd)',
    'Minimum spanning trees (Prim, Kruskal)',
    'Divide and conquer',
    'Greedy algorithms',
    'Dynamic programming',
    'NP-completeness basics',
  ],

  'Operating Systems': [
    'Processes, threads and context switching',
    'CPU scheduling algorithms',
    'Synchronisation, mutex and semaphores',
    'Deadlock detection and avoidance',
    'Memory management and paging',
    'Virtual memory and replacement policies',
    'File systems and inodes',
    'Disk scheduling',
  ],

  'DBMS': [
    'ER model and relational mapping',
    'Relational algebra and calculus',
    'SQL queries and joins',
    'Functional dependencies and normalisation',
    'B and B+ tree indexing',
    'Transactions and ACID',
    'Concurrency control protocols',
    'Recovery and logging',
  ],

  'Computer Networks': [
    'Layer architecture and encapsulation',
    'Data link layer and error control',
    'MAC, Ethernet and switching',
    'IPv4 addressing and subnetting',
    'Routing algorithms and protocols',
    'TCP: connection, flow and congestion control',
    'UDP and application protocols',
    'DNS, HTTP, SMTP, FTP',
    'Network security basics',
  ],

  'Theory of Computation': [
    'Alphabets, languages and automata basics',
    'DFA and NFA',
    'Regular expressions and regular languages',
    'Pumping lemma for regular languages',
    'Context-free grammars',
    'Pushdown automata',
    'Ambiguity and normal forms',
    'Turing machines',
    'Decidability and undecidability',
    'Reductions and Rice theorem',
  ],

  'Compiler Design': [
    'Phases of a compiler',
    'Lexical analysis and tokenisation',
    'Parsing: top-down (LL)',
    'Parsing: bottom-up (SLR, CLR, LALR)',
    'Syntax-directed translation',
    'Semantic analysis and type checking',
    'Intermediate code generation',
    'Runtime environments and activation records',
    'Code optimisation',
    'Code generation and register allocation',
  ],

  'Digital Logic': [
    'Number systems and conversions',
    'Boolean algebra and identities',
    'Karnaugh maps and minimisation',
    'Combinational circuits (MUX, decoder, adder)',
    'Sequential circuits and flip-flops',
    'Registers and counters',
    'Finite state machine design',
    'Memory and programmable logic',
    'Number representation and arithmetic',
  ],

  'Computer Organisation & Architecture': [
    'Machine instructions and addressing modes',
    'ALU, datapath and control unit',
    'Instruction pipelining and hazards',
    'Cache memory and mapping',
    'Memory hierarchy and performance',
    'I/O interface and interrupts',
    'DMA and secondary storage',
    'Multiprocessor basics',
  ],

  'Engineering Maths & aptitude': [
    'Linear algebra (matrices, eigenvalues)',
    'Calculus (limits, derivatives, integrals)',
    'Probability and distributions',
    'Discrete mathematics and combinatorics',
    'Numerical methods basics',
    'Verbal aptitude (grammar, comprehension)',
    'Quantitative aptitude (ratio, percentage, time–work)',
    'Analytical and spatial aptitude',
  ],

  'Full-length mocks & error log': [
    'Subject-wise sectional tests',
    'Previous-year GATE papers (5 years)',
    'Full-length mocks 1–8',
    'Error log by subject and topic',
    'Revision of high-weightage subjects',
    'Exam-day strategy and time split',
  ],

  /* ------------------------------------------------------------------ placement */

  'DSA patterns · arrays, strings, trees, graphs, DP': [
    'Arrays and two pointers',
    'Prefix sums and sliding window',
    'Strings and pattern matching',
    'Hashing and frequency maps',
    'Stacks and queues (monotonic stack)',
    'Linked list problems',
    'Recursion and backtracking',
    'Binary search and search-on-answer',
    'Binary trees and traversal patterns',
    'BST and lowest common ancestor',
    'Heaps and top-K problems',
    'Graphs: BFS, DFS, topological sort',
    'Union-find and minimum spanning tree',
    'Shortest path problems',
    'Greedy patterns',
    'Dynamic programming (1D, 2D, knapsack, LIS)',
    'Tries',
    'Bit manipulation',
    'Mock coding rounds',
  ],

  'DBMS & SQL': [
    'SELECT, WHERE, ORDER BY',
    'Joins (inner, outer, self)',
    'Aggregations and GROUP BY',
    'Subqueries and CTEs',
    'Window functions',
    'Normalisation and keys',
    'Indexes and query plans',
    'Transactions and ACID',
    'SQL interview question set',
  ],

  'OOP & one language in depth': [
    'Classes, objects and constructors',
    'Inheritance and composition',
    'Polymorphism and method dispatch',
    'Interfaces and abstract classes',
    'Collections / STL / built-ins',
    'Exception handling',
    'Memory model and garbage collection',
    'Generics and type system',
    'Concurrency basics',
    'Language-specific interview questions',
  ],

  'Projects · make two explainable': [
    'Choose two projects with different depth',
    'Architecture and data flow explanation',
    'README with setup and screenshots',
    'Deployment and live link',
    'Trade-offs and what you would change',
    'Demo script (60–90 seconds)',
  ],

  'Mock interviews · 1 per week': [
    'DSA mock round',
    'Core subject mock (DBMS/OS/CN)',
    'Project deep-dive round',
    'HR and behavioural round',
    'System design discussion',
    'Feedback log and fixes',
  ],

  'Resume, GitHub, LinkedIn cleanup': [
    'One-page resume structure',
    'STAR-style bullet writing',
    'Projects and metrics on resume',
    'GitHub profile README',
    'Repo READMEs and pinned repos',
    'LinkedIn headline, about and skills',
    'Portfolio link and consistency check',
  ],

  /* ------------------------------------------------------------------ aptitude */

  'Quantitative aptitude · arithmetic': [
    'Number system and divisibility',
    'Percentages',
    'Profit, loss and discount',
    'Ratio, proportion and partnership',
    'Averages and weighted averages',
    'Mixtures and alligation',
    'Simple and compound interest',
    'Time and work',
    'Pipes and cisterns',
    'Speed, time and distance',
    'Trains and boats',
    'Ages and succession',
    'Permutation, combination and probability',
    'Mensuration and geometry basics',
  ],

  'Logical reasoning · series, puzzles, seating': [
    'Number and letter series',
    'Analogies and odd-one-out',
    'Coding–decoding',
    'Blood relations',
    'Direction sense',
    'Linear and circular seating arrangement',
    'Floor, box and scheduling puzzles',
    'Syllogism',
    'Venn diagrams and set logic',
    'Input–output and machine logic',
    'Data sufficiency',
    'Statement and assumption',
  ],

  'Verbal · grammar, reading, para jumbles': [
    'Reading comprehension strategies',
    'Tenses and verb forms',
    'Articles, prepositions and conjunctions',
    'Subject–verb agreement',
    'Error spotting and sentence correction',
    'Sentence improvement',
    'Para jumbles and paragraph completion',
    'Cloze test',
    'Synonyms, antonyms and one-word substitution',
    'Idioms and phrases',
  ],

  'Data interpretation · tables, charts': [
    'Table-based DI',
    'Bar graph DI',
    'Pie chart DI',
    'Line graph DI',
    'Caselet DI',
    'Mixed / multiple-graph DI',
    'Approximation and percentage shortcuts',
    'Speed maths for DI',
    'Missing-data DI',
  ],

  'Timed sectional sets': [
    'Quant section — 20 min sets',
    'Reasoning section — 20 min sets',
    'Verbal section — 15 min sets',
    'Full-length mock tests',
    'Sectional cut-off practice',
    'Error log and weak-area revision',
  ],

  /* ------------------------------------------------------------- SSC / banking */

  'Quantitative aptitude · arithmetic + advanced maths': [
    'Number system, HCF and LCM',
    'Percentage and ratio',
    'Average and partnership',
    'Profit, loss and discount',
    'Simple and compound interest',
    'Time, work and wages',
    'Speed, distance and trains',
    'Algebra (identities, equations)',
    'Geometry (triangles, circles)',
    'Mensuration (2D and 3D)',
    'Trigonometry and heights–distances',
    'Data interpretation',
  ],

  'General intelligence & reasoning': [
    'Analogy (verbal and non-verbal)',
    'Classification and odd-one-out',
    'Number and alphabet series',
    'Coding–decoding',
    'Blood relations',
    'Direction and distance',
    'Syllogism',
    'Seating and puzzles',
    'Venn diagrams',
    'Paper folding, cutting and mirror images',
    'Matrix and word formation',
    'Mathematical operations',
  ],

  'English comprehension': [
    'Spotting errors',
    'Fill in the blanks',
    'Synonyms and antonyms',
    'Spelling correction',
    'Idioms and phrases',
    'One-word substitution',
    'Sentence improvement',
    'Active–passive voice',
    'Direct–indirect speech',
    'Cloze test',
    'Reading comprehension',
    'Para jumbles',
  ],

  'General awareness': [
    'Indian history and freedom struggle',
    'Polity and Constitution',
    'Geography (India and world)',
    'Indian economy and budget',
    'General science (physics, chemistry, biology)',
    'Static GK (books, awards, days)',
    'Art and culture',
    'Sports and defence',
  ],

  'Current affairs · monthly': [
    'Monthly national affairs',
    'Government schemes and policies',
    'Appointments and resignations',
    'Awards and honours',
    'Sports updates',
    'Defence and security news',
    'International affairs',
    'Economic and banking news',
  ],

  'Previous-year papers · 10 years': [
    '2015–2025 shift-wise papers',
    'Topic-wise question distribution',
    'Repeated question patterns',
    'Sectional cut-off analysis',
    'Error log and revision',
  ],

  'Full mocks + error log': [
    'Full-length mock tests (20+)',
    'Sectional timing practice',
    'Accuracy vs attempt strategy',
    'Error log by topic',
    'Revision of weak topics only',
  ],

  'Quantitative aptitude': [
    'Number system and simplification',
    'Percentage and ratio',
    'Average and profit–loss',
    'Simple and compound interest',
    'Time, work and speed',
    'Algebra and geometry',
    'Mensuration and trigonometry',
    'Data interpretation',
  ],

  'Reasoning': [
    'Series and analogy',
    'Coding–decoding',
    'Blood relations and direction',
    'Syllogism and Venn diagrams',
    'Seating arrangement and puzzles',
    'Mirror and water images',
    'Alphanumeric series',
    'Mathematical operations',
  ],

  'English': [
    'Spot the error',
    'Fill in the blanks',
    'Synonyms and antonyms',
    'Idioms and one-word substitution',
    'Sentence improvement',
    'Cloze test and comprehension',
    'Para jumbles',
  ],

  'Typing test · 35 wpm': [
    'English typing — 35 wpm target',
    'Hindi typing — 30 wpm target (if opted)',
    'Accuracy above 95%',
    'Home-row and touch-typing drills',
    '10-minute daily timed passages',
    'Full typing mock tests',
  ],

  'Previous papers + mocks': [
    'Previous-year papers (5–10 years)',
    'Sectional tests',
    'Full-length mocks',
    'Cut-off comparison',
    'Error log and revision',
  ],

  'Quantitative aptitude · arithmetic + DI': [
    'Simplification and approximation',
    'Number series',
    'Quadratic equations',
    'Percentage, ratio and average',
    'Profit, loss and discount',
    'Simple and compound interest',
    'Time, work and pipes',
    'Speed, distance and boats',
    'Mixtures and alligation',
    'Permutation, combination, probability',
    'Mensuration',
    'Data interpretation (table, bar, pie, caselet)',
    'Missing and radar DI',
  ],

  'Reasoning ability · puzzles, seating, syllogism': [
    'Puzzles: floor, box and month',
    'Puzzles: scheduling and comparison',
    'Linear and circular seating',
    'Syllogism (possibility cases)',
    'Inequality',
    'Coding–decoding',
    'Blood relations',
    'Direction sense',
    'Order and ranking',
    'Alphanumeric series',
    'Input–output',
    'Data sufficiency',
  ],

  'English language': [
    'Reading comprehension',
    'Cloze test',
    'Error detection',
    'Sentence improvement',
    'Para jumbles',
    'Fillers (single and double)',
    'Word usage and vocabulary',
    'Connectors',
    'Match the column',
  ],

  'Banking & general awareness': [
    'Banking basics and RBI functions',
    'Monetary policy and repo rate',
    'Types of accounts and loans',
    'NBFCs, payment banks and small finance banks',
    'Financial inclusion and schemes',
    'Insurance and capital markets',
    'Government schemes',
    'Static banking terminology',
  ],

  'Data interpretation drills': [
    '50 DI sets (topic-wise)',
    'Speed calculation techniques',
    'Approximation shortcuts',
    'Caselet and mixed DI',
    'Percentage and ratio conversion drills',
  ],

  'Full mocks with sectional timing': [
    'Prelims full mocks',
    'Mains full mocks',
    'Sectional timing practice',
    'Attempt-order strategy',
    'Accuracy and cut-off tracking',
  ],

  'Interview & banking current affairs': [
    'Banking news (last 6 months)',
    'Union budget and economic survey',
    'RBI policy updates',
    'Bank-specific preparation (if shortlisted)',
    'Common interview questions',
    'Mock interview practice',
  ],

  'Mathematics': [
    'Number system, decimals and fractions',
    'LCM and HCF',
    'Ratio, proportion and percentage',
    'Average and age problems',
    'Profit, loss and discount',
    'Simple and compound interest',
    'Time, work and wages',
    'Speed, distance and trains',
    'Mensuration (2D and 3D)',
    'Algebra and geometry',
    'Trigonometry',
    'Statistics and data interpretation',
  ],

  'Current affairs': [
    'Monthly current affairs compilation',
    'Sports and awards',
    'Government schemes',
    'Appointments and obituaries',
    'Science and technology news',
    'International events',
  ],

  /* --------------------------------------------------------------------- UPSC */

  'Polity & governance': [
    'Constitutional framework and preamble',
    'Fundamental rights and duties',
    'Directive principles of state policy',
    'Union executive (President, PM, Council)',
    'Parliament and legislative process',
    'Judiciary and judicial review',
    'Federalism and centre–state relations',
    'Local government and Panchayati Raj',
    'Constitutional and statutory bodies',
    'Amendments and basic structure',
    'Governance and civil services',
  ],

  'Modern & ancient history': [
    'Indus Valley Civilisation',
    'Vedic period and early states',
    'Mauryas, Guptas and Sangam age',
    'Delhi Sultanate',
    'Mughal empire',
    'Bhakti and Sufi movements',
    'European arrival and Battle of Plassey',
    'Revolt of 1857',
    'Socio-religious reform movements',
    'Indian National Congress and moderates',
    'Gandhian movements',
    'Revolutionary nationalism',
    'Partition and independence',
    'Post-independence consolidation',
  ],

  'Geography': [
    'Earth, latitudes and longitudes',
    'Geomorphology (landforms, plate tectonics)',
    'Climatology (winds, monsoon, cyclones)',
    'Oceanography (currents, tides)',
    'Soil, vegetation and biomes',
    'Indian physiography and rivers',
    'Indian climate and agriculture',
    'Mineral and energy resources',
    'Industry and transport',
    'World regional geography',
    'Map practice (places in news)',
  ],

  'Indian economy': [
    'Basic concepts (GDP, GNP, inflation)',
    'Growth, development and indicators',
    'Planning and NITI Aayog',
    'Fiscal policy and budget',
    'Monetary policy and RBI',
    'Banking and financial markets',
    'External sector and trade',
    'Agriculture and food security',
    'Industry and MSMEs',
    'Poverty, employment and inequality',
    'Government schemes',
  ],

  'Environment & ecology': [
    'Ecology basics and ecosystems',
    'Biodiversity and conservation',
    'Protected areas and species in news',
    'Climate change and conventions (UNFCCC, COP)',
    'Pollution (air, water, soil, plastic)',
    'Environmental laws and institutions',
    'Disaster management',
    'Sustainable development goals',
  ],

  'Current affairs · monthly compilation': [
    'PIB releases and government schemes',
    'The Hindu / Indian Express editorials',
    'Monthly compilation magazine revision',
    'Economic Survey and Budget highlights',
    'International relations in news',
    'Environment and science news',
    'Map-based place-in-news practice',
  ],

  'CSAT · qualifying paper': [
    'Comprehension passages',
    'Logical reasoning and analytical ability',
    'Basic numeracy (numbers, ratio, percentage)',
    'Data interpretation (charts and tables)',
    'Decision-making and problem solving',
    'Previous-year CSAT papers',
  ],

  'Mocks + revision cycles': [
    'Sectional tests (subject-wise)',
    'Full-length prelims mocks',
    'Revision cycle 1 (broad)',
    'Revision cycle 2 (selective)',
    'Revision cycle 3 (notes only)',
    'Error log and elimination strategy',
  ],

  /* ------------------------------------------------------------- data analyst */

  'Excel · formulas, lookups, pivot tables': [
    'Worksheet basics and shortcuts',
    'IF, AND, OR and nested logic',
    'VLOOKUP, HLOOKUP, INDEX–MATCH',
    'SUMIFS, COUNTIFS and SUMPRODUCT',
    'Text functions and data cleaning',
    'Pivot tables and slicers',
    'Charts (bar, line, combo)',
    'Conditional formatting',
    'Power Query basics',
    'Dashboard layout in Excel',
  ],

  'SQL · SELECT to joins and GROUP BY': [
    'SELECT, WHERE, ORDER BY',
    'DISTINCT, LIMIT and aliases',
    'Joins (inner, left, right, full, self)',
    'GROUP BY, HAVING and aggregates',
    'Subqueries and CTEs',
    'Window functions (ROW_NUMBER, RANK, LAG)',
    'Date and string functions',
    'CASE statements',
    'Query order of execution and optimisation',
    'Practice on real datasets',
  ],

  'Power BI · model, visuals, DAX basics': [
    'Power BI interface and data import',
    'Power Query transformations',
    'Data model and relationships',
    'Star schema basics',
    'DAX: measures vs calculated columns',
    'DAX: CALCULATE, FILTER, SUMX',
    'Core visuals and formatting',
    'Slicers, drill-through and tooltips',
    'Publishing, refresh and gateways',
    'Dashboard design principles',
  ],

  'Statistics · averages, distributions, significance': [
    'Descriptive vs inferential statistics',
    'Mean, median, mode and percentiles',
    'Variance and standard deviation',
    'Distributions (normal, binomial, Poisson)',
    'Sampling and sampling error',
    'Confidence intervals',
    'Hypothesis testing and p-values',
    'Correlation and causation',
    'A/B testing basics',
    'Simple linear regression',
  ],

  'Python · syntax, functions, files': [
    'Variables, types and operators',
    'Conditions and loops',
    'Functions and arguments',
    'Lists, tuples, sets, dictionaries',
    'Comprehensions',
    'File handling and CSV',
    'Modules and packages',
    'Error handling',
    'Classes and objects (basics)',
    'Virtual environments and notebooks',
  ],

  'Pandas · cleaning and grouping': [
    'Series and DataFrame basics',
    'Reading CSV, Excel and JSON',
    'Selecting, filtering and sorting',
    'GroupBy and aggregation',
    'Merge, join and concat',
    'Missing values and duplicates',
    'Apply, map and transform',
    'Pivot and melt',
    'Datetime operations',
    'Exporting results',
  ],

  'Dashboard project · one real dataset': [
    'Choose a dataset and define questions',
    'Data cleaning and preparation',
    'Exploratory analysis',
    'Build the data model',
    'Design the dashboard visuals',
    'Write the insight narrative',
    'Publish and share',
    'README and screenshots',
  ],

  'Explaining findings · 5-slide story': [
    'Frame the business question',
    'Show the key chart first',
    'Explain the method briefly',
    'Give three actionable insights',
    'Close with recommendation and limits',
    'Handle stakeholder questions',
  ],

  /* ---------------------------------------------------------------------- SDE */

  'DSA · patterns and problem sets': [
    'Complexity analysis',
    'Arrays, strings and two pointers',
    'Hashing and frequency maps',
    'Stacks and queues',
    'Linked lists',
    'Binary search patterns',
    'Recursion and backtracking',
    'Trees and traversal',
    'BST and heaps',
    'Graphs: BFS, DFS, topological sort',
    'Shortest path and MST',
    'Greedy',
    'Dynamic programming',
    'Tries and bit manipulation',
    'Timed contest practice',
  ],

  'OOP + one language in depth': [
    'OOP pillars with examples',
    'Classes, interfaces and abstract classes',
    'Collections and generics',
    'Exception handling',
    'Memory model and garbage collection',
    'Concurrency basics',
    'Language-specific standard library',
    'Common interview questions',
  ],

  'System design basics': [
    'Requirements and capacity estimation',
    'Scalability and load balancing',
    'Caching strategies',
    'SQL vs NoSQL choices',
    'CAP theorem and consistency',
    'Message queues and async processing',
    'API design and rate limiting',
    'Design a URL shortener',
    'Design a feed / chat system',
  ],

  'Two shippable projects': [
    'Pick two projects with different depth',
    'Scope and architecture',
    'Build the core feature end-to-end',
    'Add auth, validation and errors',
    'Deploy with a live link',
    'README with screenshots and setup',
    'Demo script and trade-off answers',
  ],

  'Mock interviews & resume': [
    'DSA mock rounds (peer or platform)',
    'Core subject mocks',
    'Project deep-dive mocks',
    'Behavioural and HR rounds',
    'Resume bullets and metrics',
    'Referral and application tracking',
  ],

  /* ---------------------------------------------------------------- fullstack */

  'HTML & CSS · layout, responsive, accessibility': [
    'Document structure and semantic tags',
    'Forms and input types',
    'CSS selectors and specificity',
    'Box model and positioning',
    'Flexbox',
    'CSS Grid',
    'Media queries and responsive design',
    'Accessibility (labels, contrast, keyboard)',
    'CSS variables and theming',
    'Transitions and animations',
  ],

  'JavaScript · language and DOM': [
    'Variables, types and coercion',
    'Functions, scope and closures',
    'Arrays and objects',
    'Array methods (map, filter, reduce)',
    'DOM selection and manipulation',
    'Events and event delegation',
    'Promises and async/await',
    'Fetch and error handling',
    'ES6+ features and modules',
    'LocalStorage and JSON',
  ],

  'React · components, state, effects': [
    'JSX and components',
    'Props and component composition',
    'useState and state updates',
    'useEffect and cleanup',
    'Lists, keys and conditional rendering',
    'Forms and controlled inputs',
    'Context and prop drilling fixes',
    'Routing (React Router)',
    'Fetching data and loading states',
    'Performance basics (memo, lazy)',
  ],

  'Node.js & Express · REST APIs': [
    'Node runtime and modules',
    'npm, package.json and scripts',
    'Express app and routing',
    'Middleware and request lifecycle',
    'REST resource design',
    'Database CRUD (MongoDB / PostgreSQL)',
    'Authentication setup (JWT / sessions)',
    'Request validation',
    'Centralised error handling',
    'File uploads and static files',
    'Environment configuration',
    'Testing APIs (Jest, Supertest, Postman)',
  ],

  'SQL & database design': [
    'Schema design and relationships',
    'Normalisation and constraints',
    'CRUD queries',
    'Joins and aggregations',
    'Indexes and query performance',
    'Transactions and ACID',
    'ORM basics (Prisma, Sequelize)',
    'Migrations and seed data',
  ],

  'Git, deployment & environment variables': [
    'Git basics and commit hygiene',
    'Branching and pull requests',
    '.env and secrets handling',
    'Build process and bundling',
    'Deploy frontend (Vercel, Netlify)',
    'Deploy backend (Render, Railway, VPS)',
    'CI with GitHub Actions',
    'Logs and uptime monitoring',
  ],

  'Auth, APIs and error handling': [
    'Sessions vs JWT',
    'Password hashing (bcrypt)',
    'OAuth and third-party login',
    'Role-based access control',
    'Rate limiting and CORS',
    'API error contracts and status codes',
    'Retries, timeouts and idempotency',
  ],

  'One full-stack portfolio project': [
    'Scope and user stories',
    'Database and API design',
    'Auth and route protection',
    'CRUD flows and validation',
    'UI states (loading, empty, error)',
    'Deployment and environment setup',
    'Tests and error monitoring',
    'README, screenshots and demo',
  ],

  /* --------------------------------------------------------------------- AI/ML */

  'Python for data work': [
    'Syntax, types and control flow',
    'Functions and comprehensions',
    'Lists, dicts and sets',
    'Files, CSV and JSON',
    'Modules and virtual environments',
    'Classes and objects',
    'Jupyter notebooks workflow',
    'Error handling and debugging',
  ],

  'Maths & statistics · linear algebra, probability': [
    'Descriptive statistics: mean, median, variance & standard deviation',
    'Probability axioms, conditional probability & Bayes theorem',
    'Common distributions (normal, binomial, Poisson)',
    'Calculus I — differentiation: derivatives & chain rule',
    'Calculus II — integration: area under curves & expectation intuition',
    'Partial derivatives, gradients & gradient descent intuition',
    'Linear algebra: vectors, matrices, eigenvalues',
    'Correlation vs causation',
    'Hypothesis testing & p-values',
    'Regression intuition: fitting a line & residuals',
  ],

  'NumPy & Pandas': [
    'NumPy arrays and dtypes',
    'Indexing, slicing and reshaping',
    'Broadcasting and vectorisation',
    'DataFrame creation and selection',
    'GroupBy and aggregation',
    'Merge and join',
    'Missing data handling',
    'Datetime operations',
    'Basic plotting (matplotlib)',
  ],

  'ML fundamentals · regression to trees': [
    'Supervised vs unsupervised learning',
    'Linear regression',
    'Logistic regression',
    'k-nearest neighbours',
    'Decision trees',
    'Random forests and boosting',
    'k-means clustering',
    'Bias–variance trade-off',
    'Train/test split and cross-validation',
    'Feature scaling and encoding',
  ],

  'scikit-learn · pipelines and evaluation': [
    'Preprocessing and ColumnTransformer',
    'Pipelines',
    'Feature engineering',
    'Model selection and GridSearchCV',
    'Metrics: accuracy, precision, recall, F1',
    'ROC-AUC and confusion matrix',
    'Handling imbalanced data',
    'Overfitting and regularisation',
    'Saving models (joblib)',
  ],

  'Deep learning basics · neural networks': [
    'Perceptron and activation functions',
    'Forward and backward propagation',
    'Loss functions and optimisers',
    'Regularisation and dropout',
    'CNNs for images',
    'RNNs and sequence models',
    'Transfer learning',
    'Training loops and GPU basics',
    'Overfitting diagnostics',
  ],

  'One deployed ML project': [
    'Dataset choice and problem framing',
    'EDA and feature engineering',
    'Model training and evaluation',
    'Baseline vs improved model',
    'Wrap the model in an API',
    'Deploy and test the endpoint',
    'README, metrics and limitations',
  ],

  'Model deployment & monitoring basics': [
    'Model serialisation',
    'Serving with FastAPI or Flask',
    'Docker basics for ML',
    'Input validation and versioning',
    'Logging predictions',
    'Drift and performance monitoring',
    'A/B rollout basics',
  ],

  /* -------------------------------------------------------------------- cyber */

  'Networking · TCP/IP, DNS, HTTP, TLS': [
    'OSI and TCP/IP layers',
    'IP addressing, ports and protocols',
    'TCP vs UDP behaviour',
    'DNS resolution and records',
    'HTTP methods, headers and status codes',
    'TLS handshake and certificates',
    'NAT, proxies and firewalls',
    'Packet capture and analysis',
  ],

  'Linux · permissions, processes, logs': [
    'File system hierarchy',
    'Permissions and ownership (chmod, chown)',
    'Users, groups and sudo',
    'Processes, signals and jobs',
    'systemd services',
    'Log files and journald',
    'Networking commands (ss, ip, curl)',
    'Bash basics and cron',
  ],

  'Web fundamentals · requests, cookies, auth': [
    'Request/response lifecycle',
    'Cookies, sessions and storage',
    'Same-origin policy and CORS',
    'Authentication vs authorisation',
    'JWT and session tokens',
    'Browser DevTools inspection',
    'Common web architecture patterns',
  ],

  'OWASP Top 10 · injection to access control': [
    'Broken access control',
    'Cryptographic failures',
    'Injection (SQL, command, XSS)',
    'Insecure design',
    'Security misconfiguration',
    'Vulnerable and outdated components',
    'Identification and authentication failures',
    'Software and data integrity failures',
    'Security logging and monitoring failures',
    'SSRF (server-side request forgery)',
  ],

  'Tools · Burp Suite, Nmap, Wireshark': [
    'Burp Suite: proxy and repeater',
    'Burp Suite: intruder and scanner',
    'Nmap: host discovery and port scans',
    'Nmap: service and OS detection',
    'Wireshark: capture and filters',
    'sqlmap and Gobuster basics',
    'Metasploit and Hydra basics',
    'Reporting findings clearly',
  ],

  'Python / Bash scripting': [
    'Python: requests and HTTP automation',
    'Python: sockets and raw connections',
    'Python: regex and text processing',
    'Bash: loops, pipes and redirection',
    'Bash: file and log automation',
    'Writing reusable recon scripts',
  ],

  'Hands-on labs · 20 rooms or labs': [
    'TryHackMe beginner path',
    'PortSwigger Web Security Academy labs',
    'HackTheBox starting point',
    'Linux privilege escalation labs',
    'Web exploitation labs',
    'Lab notes and write-ups (20 total)',
  ],

  'One CTF write-up + certification plan': [
    'Pick a beginner CTF or platform challenge',
    'Solve 5 challenges across categories',
    'Write a structured write-up',
    'Choose a certification path (eJPT, Security+, OSCP)',
    'Build a 6-month study roadmap',
  ],

  /* ------------------------------------------- appended topics (existing) */

  'International relations · neighbourhood, partners & forums': [
    'India–Pakistan relations & LoC issues',
    'India–China border & BRI',
    'Neighbourhood policy (Bangladesh, Nepal, Sri Lanka, Maldives)',
    'Indo-Pacific & Quad',
    'UN, G20, SCO, BRICS & other forums',
    'World organisations & treaties in news',
    'Places in news & map practice',
  ],

  'Science & technology · space, defence & emerging tech': [
    'ISRO missions & space technology',
    'Defence technology & missile systems',
    'Artificial intelligence & ethics',
    'Biotechnology & genetic engineering',
    'Nanotechnology & materials',
    'Information technology & cybersecurity',
    'Science & tech current affairs digest',
  ],

  'Generative AI & LLMs · APIs, RAG and evaluation': [
    'How transformers & tokens work (intuition)',
    'Calling LLM APIs & structured outputs',
    'Prompting patterns & few-shot design',
    'Embeddings & vector search',
    'RAG pipelines: chunk, retrieve, answer',
    'Function calling & agents basics',
    'Evaluation, guardrails & cost control',
    'Ship a small GenAI feature',
  ],

  'Cloud security · IAM, shared responsibility & cloud threats': [
    'Shared responsibility model',
    'Cloud IAM: users, roles & least privilege',
    'Network security groups & segmentation',
    'Encryption at rest & in transit (KMS)',
    'CloudTrail & audit logging',
    'Misconfiguration & storage exposure risks',
    'CSPM tools & continuous posture checks',
  ],

  /* ------------------------------------------------------------------ UGC NET */

  'Paper 1 · teaching, research & ICT aptitude': [
    'Teaching aptitude, methods & evaluation',
    'Research aptitude & research ethics',
    'Reading comprehension passages',
    'Communication models & barriers',
    'ICT basics, networks & digital initiatives',
    'People, development & environment',
    'Higher education system in India',
  ],

  'Paper 1 · reasoning, DI & environment speed drills': [
    'Number & letter series speed sets',
    'Data interpretation tables & graphs',
    'Blood relations & coding drills',
    'Environment & sustainable development MCQs',
    'Polity & education-policy rapid facts',
    'Timed Paper 1 simulations (50 Qs / 60 min)',
  ],

  'Paper 2 · your PG subject, unit by unit': [
    'Download the subject syllabus from NTA',
    'Map high-weightage units first',
    'Core theory unit by unit',
    'Matching, assertion–reason patterns',
    'Lists & statement questions technique',
    'Revision notes per unit',
  ],

  'Paper 2 · previous-year questions, topic-wise': [
    'Last 10 years’ papers, topic-tagged',
    'Repeated-concept register',
    'Unit-wise weightage analysis',
    'Error log by unit',
  ],

  'Full mocks & exam-day screen practice': [
    'Full two-paper CBT mocks',
    'Mark-for-review & palette navigation',
    'Time split: Paper 1 vs Paper 2',
    'Final-week rapid revision plan',
  ],

  /* ---------------------------------------------------------------- RBI Grade B */

  'Phase 1 · GA, reasoning, quant & English': [
    'General awareness (banking + current)',
    'Reasoning puzzles & seating sets',
    'Quantitative aptitude speed sets',
    'English reading comprehension',
    'Sectional cut-off strategy',
  ],

  'Phase 2 Paper 1 · Economic & Social Issues (ESI)': [
    'Growth, poverty & employment',
    'Money, banking & financial markets',
    'Fiscal policy, budget & taxation',
    'External sector & balance of payments',
    'Social sectors: health, education, population',
    'Government schemes & reports in news',
  ],

  'Phase 2 Paper 2 · Finance & Management': [
    'Financial system & RBI regulation',
    'Banking operations & risk management',
    'Financial markets & instruments',
    'Corporate finance & valuation basics',
    'Management principles & HR',
    'Marketing & organisational behaviour',
  ],

  'Descriptive writing · précis, essay & comprehension': [
    'Précis writing method',
    'Essay structure & paragraphing',
    'Reading comprehension answers',
    'Letter/report formats',
    'Timed handwritten practice',
  ],

  'Interview & institution awareness': [
    'RBI Act, structure & recent circulars',
    'Monetary policy & inflation targeting',
    'Your graduation subject deep-dive',
    'Mock interview drills',
  ],

  /* ---------------------------------------------------------------------- CDS */

  'CDS English · grammar, vocab & comprehension': [
    'Spotting errors & sentence improvement',
    'Fill-in-the-blanks & idioms',
    'Synonyms, antonyms & one-word substitution',
    'Reading comprehension passages',
    'Ordering of sentences (para jumbles)',
    'Previous CDS English papers',
  ],

  'CDS General Knowledge · polity to current affairs': [
    'Indian polity & Constitution',
    'History: freedom struggle to post-1947',
    'Geography: India & world',
    'Physics, chemistry & biology basics',
    'Economics & banking awareness',
    'Defence & current affairs updates',
  ],

  'Elementary Maths · algebra, trig & statistics (IMA/INA/AFA)': [
    'Number system, HCF–LCM & percentages',
    'Algebra: equations, progressions, logarithms',
    'Geometry & mensuration',
    'Trigonometry & heights–distances',
    'Statistics: mean, median, probability',
    'Previous CDS Maths papers',
  ],

  'SSB · screening, psychology & GTO tasks': [
    'OIR screening test practice',
    'PPDT story narration & discussion',
    'TAT, WAT & SRT psychology tests',
    'Self-description writing',
    'GTO outdoor tasks & command drills',
    'Conference technique familiarisation',
  ],

  'SSB interview & personality preparation': [
    'Interviewing-officer question patterns',
    'Defence & geopolitical awareness',
    'Academics & hobbies deep-dive',
    'Borderline-case handling & honesty drills',
  ],

  /* -------------------------------------------------------------------- AFCAT */

  'AFCAT verbal ability & comprehension': [
    'Synonyms, antonyms & idioms',
    'Error detection & sentence correction',
    'Reading comprehension passages',
    'Cloze test & para jumbles',
  ],

  'AFCAT numerical ability & reasoning': [
    'Arithmetic: percentage, profit–loss, SI–CI',
    'Time, work & speed–distance',
    'Number & letter series',
    'Blood relations & directions',
    'Data interpretation sets',
  ],

  'General awareness & defence current affairs': [
    'History & polity essentials',
    'Geography & environment',
    'Science & everyday technology',
    'Defence exercises, ranks & commands',
    'Awards, sports & current affairs',
  ],

  'Military aptitude & spatial reasoning': [
    'Paper folding & cutting',
    'Figure formation & embedded figures',
    'Rotation & mirror/water images',
    'Non-verbal analogy & classification',
  ],

  'EKT · engineering knowledge (technical branches)': [
    'Branch core paper (ECE/EE/ME/CSE)',
    'Previous EKT questions by branch',
    'Concept-to-MCQ conversion drills',
  ],

  'AFSB testing & pilot aptitude (CPSS)': [
    'AFSB Stage 1: screening & OIR',
    'Psychology tests (TAT/WAT/SRT/SD)',
    'GTO tasks & interview preparation',
    'CPSS familiarisation (flying branch)',
    'Machine test composure drills',
  ],

  /* ---------------------------------------------------------------------- CAT */

  'CAT VARC · RC & para completion': [
    'RC strategy: first pass vs deep read',
    'Inference & tone questions',
    'Para summary & odd-one-out',
    'Para completion & jumbles',
    'Topic-wise timed sets',
  ],

  'CAT DILR · logical & data puzzles': [
    'Seating & arrangement grids',
    'Venn diagrams & binary logic',
    'Games, tournaments & selection puzzles',
    'Data tables & charts interpretation',
    'Set selection: which 2 of 4 to solve',
  ],

  'CAT Quantitative Aptitude · arithmetic to geometry': [
    'Percentages, averages & mixtures',
    'Profit–loss, SI–CI & partnership',
    'Time–work & time–speed–distance',
    'P&C, probability & number properties',
    'Geometry, mensuration & coordinate basics',
    'Algebra: equations, progressions, functions',
  ],

  'Full mocks, sectional strategy & percentile tracking': [
    'Sectional mocks (40 min each)',
    'Full-length weekend mocks',
    'Attempt-order & skipping rules',
    'Percentile-vs-marks analysis',
  ],

  'GD / WAT / Personal Interview preparation': [
    'WAT writing drills (30 min)',
    'GD structure & turn-taking',
    'PI: academics, work-ex & GK grilling',
    'Mock interviews with feedback',
  ],

  /* --------------------------------------------------------------------- CLAT */

  'English · RC, grammar & vocabulary': [
    'Long-form RC speed technique',
    'Grammar: tenses, articles, agreement',
    'Vocabulary in context',
    'Sentence correction & para completion',
  ],

  'Current affairs & general knowledge': [
    'Last 12 months’ major national events',
    'International affairs & reports',
    'Constitutional amendments & bills',
    'Awards, sports & appointments',
    'Static GK: books, organisations, days',
  ],

  'Legal reasoning · torts, contracts & constitutional basics': [
    'Principal–fact application method',
    'Tort law principles & cases',
    'Contract law fundamentals',
    'Constitutional law basics',
    'Criminal law principles',
    'Legal awareness current cases',
  ],

  'Logical reasoning · critical & analytical': [
    'Assumption & inference questions',
    'Strengthen/weaken arguments',
    'Analytical puzzles & arrangements',
    'Statement–conclusion & syllogisms',
  ],

  'Quantitative techniques · Class 10 maths, applied': [
    'Ratio, percentage & averages in passages',
    'Profit–loss & interest word problems',
    'Data tables & chart reading',
    'Speed maths shortcuts',
  ],

  'Mock tests & time strategy (120 questions, 120 minutes)': [
    'Full CLAT mocks with section timing',
    'Skip-hundreds strategy per section',
    'Error log by subject',
    'Final-month revision of current affairs',
  ],

  /* ------------------------------------------------------------------ NEET PG */

  'Pre & para-clinical · anatomy to PSM': [
    'Anatomy & embryology image questions',
    'Physiology systems revision',
    'Biochemistry & nutrition',
    'Pathology: general & systemic',
    'Pharmacology by drug class',
    'Microbiology & parasitology',
    'PSM: epidemiology, programmes & stats',
    'Forensic medicine rapid facts',
  ],

  'Clinical medicine & surgery · cases and algorithms': [
    'Medicine: CVS, respiratory, neuro cases',
    'Surgery: abdomen, trauma & oncosurgery basics',
    'Management algorithms & investigations',
    'Emergency & ICU principles',
    'Image & ECG/X-ray based questions',
  ],

  'OBG, paediatrics & superspeciality-weighted topics': [
    'Obstetrics: ANC, labour, PPH',
    'Gynaecology: bleeding, tumours, ART basics',
    'Paediatrics: growth, vaccines, common illnesses',
    'Ophthalmology & ENT essentials',
    'Orthopaedics & anaesthesia pearls',
    'Radiology pattern recognition',
  ],

  'Rapid revision sprints & recall-question drills': [
    'Subject-wise revision sprints (72–120 hrs)',
    'Recall-question banks by subject',
    'Image-question marathons',
    'High-yield one-liner revision',
    'Error log & weak-subject re-drills',
  ],

  'Counselling, seat matrix & choice strategy': [
    'MCC/AIOSSL counselling rounds',
    'College & branch choice filling',
    'Deemed university & bond rules',
    'Document verification checklist',
  ],

  /* -------------------------------------------------------------------- DRDO */

  'Technical subject · GATE-paper depth in your branch': [
    'Your GATE paper syllabus, unit-mapped',
    'High-weightage units first',
    'Concept-building from a standard text',
    'Shortcut & elimination techniques',
  ],

  'Engineering mathematics & general aptitude': [
    'Linear algebra & calculus',
    'Probability & statistics',
    'Verbal aptitude & comprehension',
    'Numerical aptitude & reasoning',
  ],

  'Previous GATE papers & subject mocks': [
    'Last 10 years’ GATE PYQs (your paper)',
    'Subject-wise sectional mocks',
    'Full GATE-pattern mocks',
    'Error log by unit',
  ],

  'Interview · project, subject depth & defence awareness': [
    'Final-year project deep-dive prep',
    'Core-subject rapid-fire questions',
    'DRDO labs, missiles & programmes awareness',
    'Mock interviews with faculty-style grilling',
  ],

  /* --------------------------------------------------------------------- IELTS */

  'IELTS Listening · 4 sections, one play, no rewind': [
    'Section 1: forms, dates & numbers',
    'Section 2: maps, plans & monologues',
    'Section 3: academic discussions',
    'Section 4: lecture note-taking',
    'Signposting & distractor handling',
    'Spelling, plural & word-limit traps',
  ],

  'IELTS Academic Reading · 3 passages, 60 minutes': [
    'Skimming & scanning technique',
    'True/False/Not Given precision',
    'Matching headings & information',
    'Multiple choice & summary completion',
    '20-minutes-per-passage pacing',
  ],

  'IELTS Writing Task 1 · describe the chart or process': [
    'Overview sentence first',
    'Selecting & grouping data',
    'Paraphrasing the introduction',
    'Comparisons & trend language',
    'Process & map description structure',
    '150-word discipline & timing',
  ],

  'IELTS Writing Task 2 · essay in 40 minutes': [
    'Question-type analysis (opinion, discussion, problem)',
    'Paraphrased thesis statements',
    'PEEL body paragraphs',
    'Cohesive devices without overuse',
    'Topic vocabulary & collocations',
    'Idea generation under time pressure',
    'Timing: plan 5, write 35',
  ],

  'IELTS Speaking · Parts 1, 2 & 3 fluency practice': [
    'Part 1: familiar-topic warm answers',
    'Part 2: 2-minute long turn structure',
    'Part 3: abstract discussion extension',
    'Fluency drills & recording yourself',
    'Paraphrasing & repair strategies',
  ],

  'Full mock tests & band-wise error tracking': [
    'Weekly full simulations (all 4 skills)',
    'Band-wise error log',
    'Writing correction with band descriptors',
    'Final-week taper & exam-day routine',
  ],

  /* --------------------------------------------------------------------- TOEFL */

  'TOEFL Reading · adaptive academic passages': [
    'Main-idea & detail questions',
    'Inference & vocabulary-in-context',
    'Sentence insertion & prose summary',
    'Adaptive-module pacing strategy',
  ],

  'TOEFL Listening · lectures & conversations': [
    'Lecture note-taking systems',
    'Main idea & supporting detail',
    'Attitude & organisation questions',
    'Connecting information across talks',
  ],

  'TOEFL Speaking · independent & integrated tasks': [
    'Independent response structure (45+60s)',
    'Reading–listening–speaking integration',
    'Campus-situation responses',
    'Delivery: pace, clarity & repair',
  ],

  'TOEFL Writing · integrated & academic discussion': [
    'Integrated essay: read–listen–write method',
    'Academic discussion post structure',
    'Paraphrasing & source synthesis',
    'Grammar range & error control',
    'Word-count & timing discipline',
  ],

  'Full-length practice & score prediction': [
    'ETS practice sets under real timing',
    'At-home edition interface practice',
    'Score-percentile targeting per section',
    'Final two-week error sprint',
  ],

  /* ----------------------------------------------------------------------- GRE */

  'GRE Verbal · text completion & sentence equivalence': [
    'Text completion (1–3 blanks)',
    'Sentence equivalence pairs',
    'Word lists in context (high-frequency)',
    'Logic-first elimination technique',
  ],

  'GRE Reading comprehension · short & long passages': [
    'Short-passage purpose questions',
    'Long-passage detail & inference',
    'Author-attitude & function questions',
    'Pacing across verbal sections',
  ],

  'GRE Quantitative · arithmetic, algebra, geometry & data': [
    'Arithmetic: number properties, rates, ratios',
    'Algebra: equations, inequalities, functions',
    'Geometry & coordinate basics',
    'Data interpretation: graphs & tables',
    'Quantitative comparison strategy',
  ],

  'GRE Analytical Writing · one essay, 30 minutes': [
    'Issue-prompt analysis',
    'Thesis & supporting examples',
    'Counter-argument paragraph',
    'Timed essay drills',
  ],

  'ETS PowerPrep mocks & score-choice strategy': [
    'PowerPrep full simulations',
    'Section-level adaptive routing',
    'Score Choice sending strategy',
    'Retake planning (21-day rule)',
  ],

  /* --------------------------------------------------------------------- GMAT */

  'GMAT Quantitative Reasoning · arithmetic & algebra': [
    'Number properties & divisibility',
    'Percentages, rates & mixtures',
    'Linear & quadratic equations',
    'Inequalities & absolute value',
    'Word problems under adaptive timing',
  ],

  'GMAT Verbal Reasoning · critical reasoning & reading': [
    'CR: assumption, weaken, strengthen',
    'CR: inference & boldface questions',
    'RC: main idea & detail strategy',
    'RC: inference & application questions',
  ],

  'GMAT Data Insights · charts, tables & multi-source reasoning': [
    'Data sufficiency logic',
    'Table analysis & sorting',
    'Graphics interpretation',
    'Two-part analysis',
    'Multi-source reasoning passages',
  ],

  'Official mocks & adaptive attempt strategy': [
    'Official practice exams (adaptive)',
    'Question-order & skipping rules',
    'Time checkpoints per section',
    'Score-send planning',
  ],

  /* ----------------------------------------------------------------------- SAT */

  'Digital SAT Reading & Writing · passages & grammar-in-context': [
    'Main idea & purpose questions',
    'Words-in-context vocabulary',
    'Text structure & rhetorical synthesis',
    'Grammar: punctuation & verb agreement',
    'Transitions & expression of ideas',
  ],

  'SAT Math · algebra, advanced math & data analysis': [
    'Linear equations & inequalities',
    'Systems, graphs & word problems',
    'Quadratics & polynomial factors',
    'Geometry: area, volume, circles, trig basics',
    'Statistics & probability',
    'Desmos calculator fluency drills',
  ],

  'Bluebook official practice tests (adaptive)': [
    'Full Bluebook simulations',
    'Module-2 routing awareness',
    'Error log by domain',
    'Pacing: ~1.5 min per question',
  ],

  'Vocabulary & expression-of-ideas drills': [
    'High-frequency academic word sets',
    'Words-in-context elimination',
    'Transition & cohesion drills',
  ],

  /* ----------------------------------------------------------------------- PTE */

  'PTE Speaking · read aloud, repeat sentence & describe image': [
    'Read Aloud pacing & chunking',
    'Repeat Sentence memory technique',
    'Describe Image template + content',
    'Re-tell Lecture note method',
    'Answer Short Question speed',
  ],

  'PTE Writing · summarise written text & essay': [
    'Summarise Written Text (one sentence)',
    'Essay structure & templates',
    'Grammar & spelling accuracy drills',
    'Word-count discipline per task',
  ],

  'PTE Reading · fill-in-blanks, MCQ & re-order paragraphs': [
    'Reading & Writing Fill Blanks (collocations)',
    'Multiple-choice single/multiple answers',
    'Re-order Paragraphs logic',
    'Time allocation per item type',
  ],

  'PTE Listening · SST, fill-blanks & highlighting incorrect words': [
    'Summarise Spoken Text note method',
    'Fill Blanks (audio) spelling & words',
    'Highlight Incorrect Words focus drill',
    'Write From Dictation technique',
    'Multiple-choice & select-missing-contribution',
  ],

  'Scored mock tests & template calibration': [
    'Official scored practice tests',
    'Template timing calibration',
    'AI-scoring traps: filler words & pauses',
    'Final-week taper plan',
  ],

  /* ----------------------------------------------------------------------- AWS */

  'AWS IAM · users, roles, policies & security best practices': [
    'Users, groups, roles & trust policies',
    'Policy evaluation logic (deny wins)',
    'IAM boundaries & permission sets',
    'MFA, password policy & credential reports',
    'Cross-account & federation basics',
  ],

  'EC2, storage & elasticity · compute that scales itself': [
    'Instance types, billing & placement groups',
    'AMIs, snapshots & instance connect',
    'EBS vs instance store vs EFS vs S3',
    'Auto Scaling groups & policies',
    'ELB types: ALB/NLB/GWLB selection',
    'CloudFront & edge caching basics',
  ],

  'Databases on AWS · RDS, DynamoDB, Aurora & ElastiCache': [
    'RDS engines, Multi-AZ vs Read Replicas',
    'Aurora & global databases',
    'DynamoDB: keys, GSIs, streams, DAX',
    'ElastiCache: Redis vs Memcached',
    'Database migration (DMS, Snowball)',
  ],

  'VPC networking · subnets, routing, NAT & security groups': [
    'CIDR sizing & subnet design',
    'Route tables, IGW & NAT gateway',
    'Security groups vs NACLs',
    'VPC peering, transit gateway & endpoints',
    'Route 53 routing policies',
  ],

  'Resilient & loosely coupled architectures · SQS, SNS, EventBridge': [
    'SQS queues, visibility timeout & DLQ',
    'SNS fan-out & mobile push',
    'EventBridge event buses',
    'Step Functions orchestration',
    'API Gateway + Lambda patterns',
    'Disaster-recovery tiers (backup to pilot light)',
  ],

  'Cost-optimised, secure & operationally excellent designs': [
    'Well-Architected pillars as scenarios',
    'Reserved/Savings Plans vs On-Demand',
    'S3 storage classes & lifecycle',
    'CloudTrail vs CloudWatch vs Config',
    'Secrets Manager & KMS basics',
  ],

  'Practice exams & exam-readiness review': [
    'Timed scenario question sets',
    'Trade-off drills (cost vs performance)',
    'Weak-domain error log',
    'Exam-day composure plan',
  ],

  /* ---------------------------------------------------------------------- CCNA */

  'Network fundamentals · OSI, TCP/IP & cabling': [
    'OSI vs TCP/IP models',
    'Encapsulation & PDU flow',
    'Topologies, duplex & cabling types',
    'Network device roles',
  ],

  'IPv4 addressing & subnetting mastery': [
    'Binary fluency & dotted decimal',
    'Subnetting any prefix size',
    'VLSM & summarisation basics',
    'Private ranges & NAT addressing',
    'Speed drills under 30 seconds',
  ],

  'Switching · VLANs, trunks, STP & EtherChannel': [
    'MAC learning & switching behaviour',
    'VLANs, access ports & trunking (802.1Q)',
    'Inter-VLAN routing',
    'STP/RSTP election & port roles',
    'EtherChannel LACP/PAGP',
    'DHCP snooping & port security basics',
  ],

  'Routing essentials · static routes & intra-network forwarding': [
    'Routing table & longest-prefix match',
    'Static & default routes',
    'Administrative distance',
    'First-hop redundancy (HSRP/FHRP basics)',
  ],

  'Wireless & IP services · WLAN, DHCP, NAT, QoS': [
    'WLAN components & topologies',
    'SSID, channels & roaming basics',
    'DHCP, DNS & NTP services',
    'NAT/PAT configuration',
    'QoS markings (DSCP/COS) basics',
    'SNMP, syslog & NetFlow concepts',
  ],

  'Network security · ACLs, device hardening & VPN basics': [
    'Standard & extended ACLs',
    'Port security & device hardening',
    'SSH vs Telnet, banners & line security',
    'VPN types overview',
    'Security best-practice configuration',
  ],

  'Automation & programmability · APIs, JSON basics': [
    'REST fundamentals',
    'JSON structure reading',
    'Configuration management concepts',
    'Agile & DevOps vocabulary',
  ],

  'Lab drills & timed practice exams': [
    'Packet Tracer lab sets per domain',
    'Subnetting sprint drills',
    'Full timed practice exams',
    'Weak-domain error log',
  ],

  /* ----------------------------------------------------------------- Security+ */

  'Threats, vulnerabilities & attack indicators': [
    'Malware taxonomy & indicators',
    'Phishing & social engineering types',
    'Application attacks (XSS, SQLi, CSRF)',
    'Network attacks (DoS, MITM, DNS-based)',
    'Physical & supply-chain threats',
  ],

  'Threat-actor & attack methodology foundations': [
    'Threat actor types & motives',
    'Recon & enumeration concepts',
    'Vulnerability scanning vs pentesting',
    'Threat intelligence basics',
  ],

  'Security architecture & secure system design': [
    'Secure design principles',
    'Redundancy, backups & resilience',
    'Segmentation, micro-segmentation & zero trust',
    'Cloud & virtualisation security',
    'Embedded, SCADA & IoT security',
    'Secure protocols & port mapping',
  ],

  'Implementation & hardening · controls that actually deploy': [
    'Firewalls, WAF & next-gen controls',
    'Secure configurations & hardening guides',
    'Certificates deployment',
    'Patch management & vulnerability fixes',
    'Wireless security implementation',
    'DLP, endpoint & email security controls',
  ],

  'Operations & incident response · SIEM to containment': [
    'SIEM, SOAR & log sources',
    'Alert triage & false-positive handling',
    'Incident response lifecycle',
    'Digital forensics preservation basics',
    'Backup, recovery & continuity drills',
  ],

  'Identity, access & cryptography (PKI)': [
    'Authentication factors & MFA methods',
    'SSO, SAML, OAuth & federation',
    'Access control models (RBAC/ABAC)',
    'Hashing, salting & digital signatures',
    'Symmetric vs asymmetric encryption',
    'PKI: CA, certificates & trust chains',
    'Blockchain & passwordless concepts',
  ],

  'Governance, risk & compliance': [
    'Security policies & frameworks',
    'Risk assessment & matrices',
    'Business impact analysis',
    'Regulatory & privacy basics',
    'Third-party & supply-chain risk',
  ],

  'Performance-based question drills & full mocks': [
    'Log-analysis PBQ drills',
    'Drag-and-drop & matching PBQs',
    'Full timed mocks (90 Qs / 90 min)',
    'Weak-domain error log',
  ],

  /* ----------------------------------------------------------------------- PMP */

  'People domain · leading teams & stakeholders': [
    'Servant leadership & team charter',
    'Conflict management styles',
    'Stakeholder engagement & influence',
    'Emotional intelligence & virtual teams',
    'Mentoring & performance conversations',
  ],

  'Process domain · predictive planning & execution': [
    'Initiating: charter & assumptions',
    'Scope: WBS & requirements traceability',
    'Schedule: network diagrams & critical path',
    'Cost estimating & budgeting',
    'Risk identification & response planning',
    'Procurement & vendor selection',
  ],

  'Process domain · monitoring, control & closing': [
    'Earned value management (PV/EV/AC)',
    'Variance & performance reporting',
    'Integrated change control',
    'Lessons learned & project closure',
  ],

  'Business environment · governance & compliance': [
    'Project governance structures',
    'Benefits realisation & business value',
    'Compliance & regulatory constraints',
    'Organisational change management',
  ],

  'Agile & hybrid delivery · ceremonies, backlog & velocity': [
    'Scrum roles, events & artefacts',
    'Kanban, WIP limits & flow metrics',
    'Backlog refinement & story estimation',
    'Release planning & retrospectives',
    'Hybrid tails: predictive + agile mix',
  ],

  'Full 180-question mocks & application review': [
    'Timed 180-question simulations',
    'Scenario-answer elimination technique',
    'PMI application experience writing',
    'Final-week formula & process revision',
  ],

  /* ----------------------------------------------------------------------- CFA */

  'Quantitative methods · time value, statistics & probability': [
    'Time value of money & discounting',
    'Rates of return & annuities',
    'Probability & Bayes’ theorem',
    'Distributions & sampling',
    'Hypothesis testing basics',
  ],

  'Economics · demand, macro policy & FX': [
    'Supply, demand & elasticity',
    'Business cycles & monetary/fiscal policy',
    'Inflation & unemployment measures',
    'Exchange rates & parity conditions',
    'FX spot/forward calculations',
  ],

  'Financial statement analysis · IFRS reporting & ratios': [
    'Income statement & comprehensive income',
    'Balance sheet & cash-flow statements',
    'Revenue recognition & inventories (IFRS)',
    'Long-term assets & depreciation',
    'Debt, taxes & pensions basics',
    'Financial statement analysis applications',
    'Ratio analysis & DuPont decomposition',
  ],

  'Corporate issuers · capital structure & governance': [
    'Cost of capital (WACC)',
    'Capital structure theories',
    'Dividend policy & share repurchases',
    'Corporate governance & ESG basics',
  ],

  'Equity investments · market efficiency & valuation basics': [
    'Market organisation & efficiency',
    'Security market indices',
    'Dividend discount models (DDM)',
    'Free cash flow to firm/equity',
    'Market-based valuation multiples',
  ],

  'Fixed income · bonds, yield curves & duration': [
    'Bond features & pricing maths',
    'Yield to maturity & spot rates',
    'Yield curve shapes & strategies',
    'Duration & convexity',
    'Credit analysis & securitisation basics',
  ],

  'Derivatives & alternative investments': [
    'Forward & futures pricing basics',
    'Options: payoff & strategies intro',
    'Swaps overview',
    'Hedge funds, private equity & real estate',
    'Commodities & infrastructure basics',
  ],

  'Portfolio management, ethics & practice-question drilling': [
    'Portfolio risk & return basics',
    'IPS construction (ability/willingness)',
    'Code of Ethics & Standards of Practice',
    'GIPS basics',
    'Thousands of practice questions by topic',
    'Mock exams under timed conditions',
  ],

  /* --------------------------------------------------------------------- Azure */

  'Microsoft Entra ID · users, groups, MFA & conditional access': [
    'Users, groups & licences',
    'Authentication methods & MFA registration',
    'Conditional Access policies',
    'RBAC roles vs Entra roles',
    'Managed identities & service principals',
  ],

  'Governance · RBAC, Azure Policy, tags & resource locks': [
    'Management group hierarchy',
    'Role assignments & custom roles',
    'Azure Policy definitions & initiatives',
    'Tags & resource locks',
    'Cost management & budgets',
  ],

  'Virtual networks · VNet, subnets, NSGs & peering': [
    'VNet & subnet address planning',
    'NSG rules & ASGs',
    'Route tables & user-defined routes',
    'VNet peering & VPN/ExpressRoute concepts',
    'Azure Firewall & bastion basics',
    'DNS zones & private endpoints',
  ],

  'VMs & storage accounts · disks, snapshots, tiers': [
    'VM sizes, availability sets & zones',
    'Managed disks & snapshots',
    'Storage account types & tiers',
    'Blob containers & access tiers',
    'Azure Files & File Sync',
    'VM scale sets & templates (ARM/Bicep intro)',
  ],

  'App Service & containers · Web Apps, ACI & AKS basics': [
    'App Service plans & deployment slots',
    'Container Instances (ACI)',
    'AKS concepts for administrators',
    'Container Registry basics',
  ],

  'Monitoring · Azure Monitor, metrics, alerts & Log Analytics': [
    'Metrics vs logs & Activity Log',
    'Diagnostic settings',
    'Alert rules & action groups',
    'Log Analytics & KQL basics',
    'Network Watcher tools',
  ],

  'Backup & disaster recovery · Recovery Services vaults': [
    'Azure Backup policies',
    'Vaults, retention & restore options',
    'Azure Site Recovery concepts',
    'File-share backup & sync centre',
  ],

  'Hands-on labs & official practice assessment': [
    'Portal & CLI lab drills per domain',
    'Microsoft Learn path completion',
    'Official practice assessment (>70% target)',
    'Weak-domain error log',
  ],

  /* ------------------------------------------------------------- CTET teacher */

  'Child development & pedagogy · learning theories to inclusion': [
    'Child development principles (6–14 yrs)',
    'Piaget, Vygotsky & Kohlberg applied',
    'Learning theories: behaviourism to constructivism',
    'Intelligence, aptitude & individual differences',
    'Inclusive education & CWSN',
    'Assessment: formative vs summative, CCE',
    'NEP 2020 foundations for teachers',
  ],

  'Language 1 · comprehension, grammar & pedagogy (English/Hindi)': [
    'Unseen passage comprehension',
    'Grammar: parts of speech, tense, voice',
    'Vocabulary & language functions',
    'Pedagogy: approaches to language teaching',
    'Multilingual classroom strategies',
  ],

  'Language 2 · second language & classroom pedagogy': [
    'Second-language comprehension passages',
    'Grammar in context (error correction)',
    'Principles of language learning',
    'Teaching-learning material selection',
  ],

  'Mathematics · Class 1–8 concepts & teaching methods': [
    'Number system, fractions & decimals',
    'Geometry: shapes, symmetry, mensuration',
    'Algebra basics & patterns',
    'Data handling & estimation',
    'Maths pedagogy: concrete→abstract, errors analysis',
    'Activity-based maths teaching',
  ],

  'EVS & Social Studies · Class 1–8 concepts and pedagogy': [
    'EVS themes: family, food, shelter, travel',
    'History: early humans to modern India',
    'Geography: maps, resources, environment',
    'Civics: Constitution, government, rights',
    'Pedagogy: inquiry & activity-based learning',
  ],

  'Science · Class 6–8 concepts and pedagogy (Paper 2)': [
    'Food, materials & microorganisms',
    'Force, light, sound & electricity basics',
    'Living organisms & environment',
    'Science pedagogy: experiments & models',
  ],

  'Previous CTET papers & mock tests': [
    'Last 8 years’ Paper 1 & 2 (set-wise)',
    'Topic-wise weightage patterns',
    'Timed full mocks (150 Qs / 150 min)',
    'Error log by subject',
  ],

  'After CTET · KVS, DSSSB & state teacher recruitments': [
    'KVS PRT/TGT/PGT exam pattern',
    'DSSSB & state TET pathways',
    'Document & eligibility checks',
    'Interview/demo-lesson preparation',
  ],

  /* ------------------------------------------------------------------ SBI PO */

  'SBI Prelims · English, quant & reasoning speed sets': [
    'Reading comprehension speed sets',
    'Quant: approximation, quadratic equations, DI',
    'Reasoning: puzzles & seating at speed',
    'Sectional cut-off strategy',
  ],

  'SBI Mains · data interpretation & advanced reasoning': [
    'Advanced DI: caselets, missing & mixed graphs',
    'Complex puzzles & seating arrangements',
    'Logical reasoning & inequality',
    'Data-sufficiency speed sets',
  ],

  'SBI Mains · quantitative aptitude & English depth': [
    'Arithmetic depth (SI-CI, P&L, time-work)',
    'Number series & quadratic equations',
    'RC, cloze test & para jumbles',
    'Error spotting & sentence improvement',
  ],

  'General awareness · economy, banking & current affairs': [
    'RBI policy, monetary tools & inflation',
    'Banking terms, NPAs & priority-sector lending',
    'Union Budget & Economic Survey themes',
    'Government schemes for finance inclusion',
    'Last 4–5 months’ banking/news revision',
  ],

  'Descriptive writing · essay & letter (mains)': [
    'Essay structure & contemporary topics',
    'Letter formats (formal/business)',
    'Typing speed & accuracy under timer',
  ],

  'Psychometric test, GD & interview preparation': [
    'Psychometric test consistency strategy',
    'GD topics: banking, economy, current issues',
    'Interview: academics, banking GK, current affairs',
    'Mock GD/interview drills',
  ],

  /* --------------------------------------------------------------------- NDA */

  'NDA Maths · Class 11–12 algebra, calculus & vectors': [
    'Sets, relations, functions & complex numbers',
    'Matrices, determinants & linear equations',
    'Trigonometry & inverse trig functions',
    'Analytical geometry: straight lines, circles, parabola',
    'Differential & integral calculus',
    'Vectors & 3D geometry',
    'Probability & statistics',
  ],

  'GAT English · grammar, vocabulary & comprehension': [
    'Spotting errors & sentence improvement',
    'Synonyms, antonyms & idioms',
    'Reading comprehension passages',
    'Fill-in-the-blanks & para jumbles',
  ],

  'GAT General Knowledge · physics, chemistry & biology': [
    'Mechanics, light, electricity & magnetism',
    'Matter, acids-bases, metals & carbon compounds',
    'Cell, human body systems & diseases',
    'Everyday science & inventions',
  ],

  'GAT Social Studies · history, polity & geography': [
    'Freedom struggle & modern India',
    'Constitution: rights, parliament, judiciary',
    'Physical & Indian geography',
    'Civics: local bodies & governance',
  ],

  'GAT Current affairs & defence awareness': [
    'Defence exercises, ranks & commands',
    'National & international last-6-months news',
    'Awards, sports & reports',
  ],

  'SSB · screening, psychology, GTO & interview': [
    'OIR & PPDT screening practice',
    'TAT / WAT / SRT / self-description',
    'GTO outdoor & group discussion tasks',
    'Interviewing-officer question bank',
  ],

  /* ------------------------------------------------------------------ RRB ALP */

  'CBT 1 · mathematics & mental ability': [
    'Number system, HCF–LCM & percentages',
    'Ratio, averages, profit–loss',
    'Time, work & speed–distance',
    'Series, coding & blood relations',
  ],

  'CBT 1 · general science, GK & current affairs': [
    'Class 10 physics & chemistry',
    'Biology & environmental science',
    'Indian polity, history & geography basics',
    'Railway awareness & current affairs',
  ],

  'CBT 2 · maths, physics & chemistry depth': [
    'Advanced Class 10 + basic Class 11–12 physics',
    'Chemistry: mole concept, acids-bases, metals',
    'Algebra, geometry & mensuration depth',
    'Numerical problem-solving speed',
  ],

  'CBT 2 · basic science, computer & trade basics': [
    'Computer fundamentals & MS Office basics',
    'Trade theory for your ITI/diploma trade',
    'Electrical/mechanical fundamentals (trade-wise)',
    'Environmental & safety awareness',
  ],

  'CBAT · computer-based aptitude test drills': [
    'Memory test formats',
    'Perceptual speed & accuracy drills',
    'Spatial reasoning on screen',
    'Timed CBAT simulations',
  ],

  'Document verification & medical preparation': [
    'Certificate & category document checklist',
    'Eye-sight standards for ALP',
    'Medical fitness guidelines',
  ],

  /* ------------------------------------------------------------ Data Engineer */

  'Advanced SQL & data modelling · star schemas that scale': [
    'Window functions & CTE patterns',
    'Dimensional modelling: facts & dimensions',
    'Slowly changing dimensions (SCD 1–3)',
    'Partitioning & clustering strategies',
    'Query optimisation & indexing',
  ],

  'Python for pipelines · APIs, files & orchestration basics': [
    'Requests & pagination patterns',
    'CSV/JSON/Parquet ingestion',
    'Argparse, logging & config',
    'Idempotent loaders & retries',
    'SQLAlchemy basics',
  ],

  'ETL vs ELT · batch, CDC & streaming concepts': [
    'ETL vs ELT trade-offs',
    'Batch windows & late data',
    'Change data capture (CDC)',
    'Streaming basics: Kafka/Kinesis concepts',
    'Schema evolution handling',
  ],

  'Apache Spark · DataFrames, partitioning & performance': [
    'RDD vs DataFrame intuition',
    'Transformations & actions',
    'Shuffle, partition & skew handling',
    'Delta/Iceberg lakehouse basics',
    'Spark SQL essentials',
  ],

  'Airflow & dbt · scheduled, tested transformations': [
    'DAGs, sensors & backfills',
    'dbt models, sources & seeds',
    'dbt tests & documentation',
    'CI for analytics code',
    'Alerting on failed runs',
  ],

  'Data warehouses · Snowflake, BigQuery & Redshift patterns': [
    'Columnar storage & clustering',
    'Warehouse cost controls (credits/slots)',
    'Semi-structured data (JSON/VARIANT)',
    'Time travel & cloning basics',
    'Access control & sharing',
  ],

  'Data quality, lineage & pipeline observability': [
    'Freshness & volume checks',
    'Uniqueness & referential tests',
    'Lineage tools (OpenLineage basics)',
    'SLA alerts & on-call runbooks',
  ],

  'Capstone pipeline · source to warehouse to dashboard': [
    'Pick a source (API + CSV)',
    'Ingest with Python, land raw',
    'Transform with dbt/Spark',
    'Load warehouse, add tests',
    'Dashboard handoff + README',
  ],

  /* -------------------------------------------------------------- DevOps Eng */

  'Linux administration for ops · users, permissions, services': [
    'Users, groups, sudo & permissions',
    'systemd services & journald logs',
    'Process, memory & disk inspection',
    'Networking commands (ss, curl, dig)',
    'Shell scripting for ops tasks',
  ],

  'Git & CI/CD pipelines · GitHub Actions end-to-end': [
    'Branching & PR workflows',
    'GitHub Actions jobs, matrices & caching',
    'Secrets & environment protection',
    'Build-test-deploy pipelines',
    'Rollback & artifact handling',
  ],

  'Docker · images, compose & registries': [
    'Dockerfile best practices',
    'Multi-stage builds & layer caching',
    'Docker Compose for local stacks',
    'Registries & image scanning',
  ],

  'Kubernetes essentials · pods, services, troubleshooting': [
    'Pods, deployments & replica sets',
    'Services, ingress & configmaps/secrets',
    'kubectl debugging workflow',
    'Namespaces & resource limits',
    'Helm charts basics',
  ],

  'Terraform · infrastructure as code fundamentals': [
    'Providers, resources & state',
    'Variables, modules & workspaces',
    'Plan/apply workflows & drift',
    'Remote state backends',
  ],

  'Cloud for DevOps · AWS/Azure core services in practice': [
    'IAM roles & policies for pipelines',
    'VPC/subnet basics for workloads',
    'EC2/App Service deployment patterns',
    'Cost controls & tags',
  ],

  'Monitoring, logging & incident basics · Prometheus & Grafana': [
    'Metrics, labels & recording rules',
    'Grafana dashboards that answer questions',
    'Log aggregation basics (ELK/Loki)',
    'Alerting & on-call etiquette',
  ],

  'Capstone · deploy a 3-tier app with full pipelines': [
    'Containerise frontend + backend',
    'CI pipeline with tests & scan',
    'Deploy to K8s/cloud with Terraform',
    'Dashboards + alerts wired',
    'Runbook & README',
  ],

  /* --------------------------------------------------------- Salesforce Dev */

  'Salesforce org, Lightning & Trailhead fundamentals': [
    'Org editions & Lightning navigation',
    'Objects, fields & relationships',
    'Dev Console & Trailhead playgrounds',
    'App building basics',
  ],

  'Apex programming · triggers, classes & SOQL/SOSL': [
    'Apex types, collections & governor limits',
    'SOQL queries & SOSL search',
    'Trigger framework patterns',
    'Batch Apex & future methods',
    'Exception handling & tests',
  ],

  'Lightning Web Components · UI that reps actually use': [
    'LWC components & reactive properties',
    'Wire services & imperative Apex',
    'Lightning Data Service basics',
    'Events, navigation & styling (SLDS)',
  ],

  'Flows & automation · record-triggered, screen & scheduled': [
    'Record-triggered flows',
    'Screen flows & approvals',
    'Scheduled & subflows',
    'Flow debugging & limits',
  ],

  'Data model, security & sharing · OWD, roles, profiles': [
    'Org-wide defaults & sharing rules',
    'Role hierarchy & territory patterns',
    'Profiles vs permission sets',
    'Field-level security',
  ],

  'Integrations · REST callouts, named credentials & Platform Events': [
    'REST callouts from Apex',
    'Named credentials & external services',
    'Platform events & streaming basics',
    'MuleSoft/connectivity overview',
  ],

  'Testing & deployment · Apex tests, SFDX & change sets': [
    'Apex test classes & coverage rules',
    'SFDX project workflow',
    'Metadata API & CI deployments',
    'Sandbox strategies',
  ],

  'Platform Developer I practice & Trailhead projects': [
    'Superbadges (Apex/problem solving)',
    'PD1 domain weightage plan',
    'Timed practice exams',
    'Hands-on org project portfolio',
  ],

  /* -------------------------------------------------------- ServiceNow Dev */

  'ServiceNow platform & ITSM fundamentals · instances & navigation': [
    'Instance, navigator & application menu',
    'Incidents, problems & change story',
    'Knowledge & service catalog basics',
    'Update sets concept',
  ],

  'Tables, forms & dictionaries · data modelling on SNOW': [
    'Task table inheritance',
    'Creating/extending tables',
    'Form sections & related lists',
    'Dictionary entries & choices',
  ],

  'Client scripts, UI policies & business rules': [
    'Client scripts (onLoad/onChange/onSubmit)',
    'UI policies & data policies',
    'Business rules (before/after/async)',
    'Transform maps basics',
  ],

  'Flow Designer & workflows · approvals that actually work': [
    'Flow triggers & actions',
    'Approval chains',
    'Legacy workflows vs Flow Designer',
    'SLA definitions & breaches',
  ],

  'Script includes, REST & integrations': [
    'Script includes & GlideRecord',
    'REST message APIs',
    'MID servers (concept)',
    'IntegrationHub spokes overview',
  ],

  'CSA certification prep · domain blueprint & practice': [
    'CSA domain weightages',
    'PDI hands-on exercises',
    'Practice exams & flashcards',
    'Exam-day strategy',
  ],

  /* ------------------------------------------------- school: Class 11 & 12 new */

  'Physics · Class 11 full syllabus': [
    'Units and measurement',
    'Motion in a straight line',
    'Motion in a plane (projectiles, circular motion)',
    'Laws of motion',
    'Work, energy and power',
    'System of particles and rotational motion',
    'Gravitation',
    'Mechanical properties of solids and fluids',
    'Thermal properties of matter',
    'Thermodynamics',
    'Kinetic theory of gases',
    'Oscillations (SHM)',
    'Waves',
  ],

  'Chemistry · Class 11 full syllabus': [
    'Some basic concepts of chemistry (mole concept)',
    'Structure of atom',
    'Classification of elements and periodicity',
    'Chemical bonding and molecular structure',
    'States of matter (gaseous and liquid)',
    'Thermodynamics',
    'Equilibrium (ionic and chemical)',
    'Redox reactions',
    'Organic chemistry: basic principles and techniques',
    'Hydrocarbons',
  ],

  'Maths · Class 11 full syllabus': [
    'Sets',
    'Relations and functions',
    'Trigonometric functions',
    'Complex numbers and quadratic equations',
    'Linear inequalities',
    'Permutations and combinations',
    'Binomial theorem',
    'Sequences and series',
    'Straight lines',
    'Conic sections',
    'Introduction to three-dimensional geometry',
    'Limits and derivatives',
    'Statistics',
    'Probability',
  ],

  'Biology · Class 11 full syllabus': [
    'The living world and biological classification',
    'Plant kingdom and animal kingdom',
    'Morphology and anatomy of flowering plants',
    'Structural organisation in animals',
    'Cell: the unit of life and cell cycle',
    'Biomolecules',
    'Photosynthesis and respiration in plants',
    'Plant growth and development',
    'Breathing and exchange of gases',
    'Body fluids and circulation',
    'Excretory products and their elimination',
    'Locomotion and movement',
    'Neural control and chemical coordination',
  ],

  'Biology · full syllabus': [
    'Sexual reproduction in flowering plants',
    'Human reproduction and reproductive health',
    'Principles of inheritance and variation',
    'Molecular basis of inheritance',
    'Evolution',
    'Human health and disease',
    'Microbes in human welfare',
    'Biotechnology: principles and processes',
    'Biotechnology applications',
    'Organisms and populations',
    'Ecosystem',
    'Biodiversity and conservation',
  ],

  'Entrance prep · NEET selected chapters': [
    'High-weightage Biology chapters (NCERT lines)',
    'Chemistry: mole concept, bonding, equilibrium, kinetics',
    'Organic chemistry name reactions revision',
    'Physics: current electricity, optics, modern physics numericals',
    'Previous-year questions chapter-wise',
    '180-question mock tests & error log',
  ],

  'Previous-year papers & annual exam practice': [
    'Last 5 years annual-exam papers',
    'Sample paper walkthrough',
    'Chapter-wise weightage map',
    'Timed attempts with self-check',
    'Presentation, diagrams and neatness',
  ],

  'Accountancy · Class 11 recording & financial statements': [
    'Introduction to accounting and double entry',
    'Recording of business transactions (journal)',
    'Bank reconciliation statement',
    'Inventories',
    'Depreciation',
    'Bills of exchange',
    'Rectification of errors',
    'Financial statements of sole proprietors',
    'Accounts from incomplete records',
  ],

  'Economics · Class 11 statistics & micro basics': [
    'Statistics: collection and organisation of data',
    'Presentation of data (tables and diagrams)',
    'Measures of central tendency',
    'Correlation',
    'Index numbers',
    'Introduction to microeconomics',
    'Consumer equilibrium and demand',
    'Producer behaviour and supply',
    'Price determination under perfect competition',
  ],

  'Business Studies · Class 11 business fundamentals': [
    'Business, trade and commerce',
    'Forms of business organisations',
    'Private, public and cooperative sectors',
    'Multinational corporations',
    'Small business and entrepreneurship',
    'Business environment',
    'Internal trade and chambers of commerce',
    'International trade and global bodies (WTO, IMF, World Bank)',
  ],

  'History · Class 11 world history themes': [
    'From the beginning of time',
    'Writing and city life',
    'An empire across three continents',
    'The central Islamic lands',
    'Nomadic empires',
    'The three orders (medieval Europe)',
    'Changing cultural traditions',
    'Confronting colonialism',
    'The industrial revolution',
    'Displacing indigenous peoples',
    'Paths to modernity',
    'The Cold War era',
  ],

  'Political Science · Class 11 Constitution & theory': [
    'Constitutional philosophy and Indian Constitution highlights',
    'Fundamental rights and duties',
    'Legislature, executive and judiciary',
    'Federalism and local government',
    'Election process and electoral reforms',
    'Political theory: liberty, equality, social justice',
    'Rights, citizenship, nationalism, secularism, peace and development',
  ],

  'Geography · Class 11 physical geography & India': [
    'Origin and interior of the earth',
    'Minerals and rocks',
    'Landforms: plate tectonics, volcanoes, earthquakes',
    'Oceanography: relief, salinity, movements',
    'Atmosphere and solar radiation',
    'Weather, winds, cyclones and climate',
    'Vegetation and soils',
    'India: physiography and drainage',
    'India: climate, monsoon, natural vegetation and soils',
  ],

  'History · Class 12 themes in Indian history': [
    'Bricks, beads and bones (Harappan civilisation)',
    'Kings, farmers and towns',
    'Kinship, caste and class',
    'Thinkers, beliefs and buildings',
    'Bhakti-Sufi traditions',
    'Travellers and their accounts',
    'Colonialism and the countryside',
    'Rebels and the Raj (1857)',
    'Mahatma Gandhi and the nationalist movement',
    'Partition and independence',
    'Framing the Constitution',
  ],

  'Political Science · contemporary world & Indian politics': [
    'The Cold War era and end of bipolarity',
    'US hegemony and alternative centres of power',
    'Contemporary South Asia',
    'International organisations',
    'Globalisation: debates and effects',
    'Challenges of nation-building',
    'Crisis of democratic order',
    'Regional aspirations and recent developments',
  ],

  'Geography · Class 12 human geography & India': [
    'Nature and scope of human geography',
    'Population: distribution, density and growth',
    'Human activities: primary, secondary, tertiary sectors',
    'Transport and communication',
    'International trade basics',
    'India: population and human activities',
    'India: transport networks and geographical perspectives',
    'Planning and sustainable development',
  ],
};

/**
 * Enrichment pass: deeper chapter lists for topics that were too thin.
 * These override the entries above (single source of truth for learners).
 */
const ENRICHMENTS: Record<string, string[]> = {
  /* ---- exams: language & admissions ---- */
  'Full mock tests & band-wise error tracking': [
    'Weekly full simulations (all 4 skills)',
    'Band-wise error log',
    'Writing correction with public band descriptors',
    'Speaking practice with partner/recordings',
    'Listening traps: plurals, spelling, distractors',
    'Reading timing drills (20 min per passage)',
    'Final-week taper & exam-day routine',
  ],
  'TOEFL Reading · adaptive academic passages': [
    'Main-idea & purpose questions',
    'Detail and NOT questions',
    'Inference questions',
    'Vocabulary-in-context',
    'Sentence insertion',
    'Prose summary completion',
    'Adaptive-module pacing strategy',
  ],
  'TOEFL Listening · lectures & conversations': [
    'Lecture note-taking systems',
    'Main idea & supporting detail',
    'Attitude & organisation questions',
    'Connecting information across talks',
    'Conversation intent & function questions',
    'Distractor & paraphrase drills',
  ],
  'TOEFL Speaking · independent & integrated tasks': [
    'Independent response structure (45s prep, 60s speak)',
    'Reading–listening–speaking integration',
    'Campus-situation responses',
    'Lecture-summarisation responses',
    'Delivery: pace, clarity & repair',
    'Recorded practice with self-review',
  ],
  'Full-length practice & score prediction': [
    'ETS practice sets under real timing',
    'At-home edition interface practice',
    'Section score targeting vs university cut-offs',
    'Speaking recording drills',
    'Writing template calibration',
    'Final two-week error sprint',
  ],
  'GRE Verbal · text completion & sentence equivalence': [
    'Text completion: single-blank traps',
    'Text completion: two and three blanks',
    'Sentence equivalence: pair matching',
    'High-frequency GRE vocabulary in context',
    'Support vs contrast signal words',
    'Logic-first elimination technique',
    'Timed mixed drills',
  ],
  'GRE Reading comprehension · short & long passages': [
    'Short-passage purpose questions',
    'Long-passage main idea',
    'Detail questions',
    'Inference questions',
    'Author attitude & tone',
    'Function-of-paragraph questions',
    'Pacing across verbal sections',
  ],
  'GRE Analytical Writing · one essay, 30 minutes': [
    'Issue-prompt analysis',
    'Thesis & supporting examples',
    'Counter-argument paragraph',
    'Organization & transitions',
    'Timed essay drills',
    'Word-count discipline (400+ words)',
  ],
  'ETS PowerPrep mocks & score-choice strategy': [
    'PowerPrep full simulations (PP1/PP2)',
    'Section-level adaptive routing',
    'Score Choice & score-send strategy',
    'Retake planning (21-day rule)',
    'Error log by question type',
    'Final-week taper plan',
  ],
  'GMAT Verbal Reasoning · critical reasoning & reading': [
    'CR: assumption questions',
    'CR: weaken & strengthen',
    'CR: inference questions',
    'CR: boldface & paradox',
    'RC: main idea & primary purpose',
    'RC: detail questions',
    'RC: inference & application',
    'RC: passage structure & logic flow',
  ],
  'Official mocks & adaptive attempt strategy': [
    'Official practice exams (adaptive)',
    'Question-order & skipping rules',
    'Time checkpoints per section',
    'Guessing policy: never leave blank',
    'Score-send planning (5 free reports)',
    'Final two-week revision cycle',
  ],
  'Bluebook official practice tests (adaptive)': [
    'Full Bluebook simulations (R&W + Math)',
    'Module 1 vs Module 2 routing awareness',
    'Error log by domain',
    'Pacing benchmarks (R&W 71 min/54 Qs, Math 70 min/44 Qs)',
    'Desmos calculator fluency drills',
    'Score-goal tracking & retake plan',
  ],
  'Vocabulary & expression-of-ideas drills': [
    'High-frequency academic word sets',
    'Words-in-context in every passage type',
    'Multiple-meaning words (address, state, form…)',
    'Transition & cohesion drills',
    'Rhetorical synthesis practice',
    'Trap answer-pattern recognition',
  ],
  'PTE Writing · summarise written text & essay': [
    'Summarise Written Text (one sentence, 5–75 words)',
    'Essay structure & templates',
    'Grammar range & spelling accuracy',
    'Content & form scoring awareness',
    'Word-count discipline per task',
    'Timed practice with feedback',
  ],
  'PTE Reading · fill-in-blanks, MCQ & re-order paragraphs': [
    'Reading & Writing Fill Blanks (collocations)',
    'Reading Fill Blanks (vocabulary)',
    'Multiple-choice single answer',
    'Multiple-choice multiple answers',
    'Re-order Paragraphs logic',
    'Time allocation per item type',
  ],
  'Scored mock tests & template calibration': [
    'Official scored practice tests',
    'Template timing calibration',
    'AI-scoring traps: filler words & long pauses',
    'Speaking fluency drills',
    'Listening note-taking practice',
    'Final-week taper plan',
  ],

  /* ---- govt exams ---- */
  'Paper 2 · previous-year questions, topic-wise': [
    'Last 10 years’ papers, topic-tagged',
    'Repeated-concept register',
    'Unit-wise weightage analysis',
    'Assertion–reason trap patterns',
    'Unit-wise mocks',
    'Error log by unit',
  ],
  'Full mocks & exam-day screen practice': [
    'Full two-paper CBT mocks',
    'Mark-for-review & palette navigation',
    'Time split: Paper 1 vs Paper 2',
    'Rough-work optimisation',
    'Previous shift difficulty analysis',
    'Final-week rapid revision plan',
  ],
  'Interview & institution awareness': [
    'RBI Act, structure & recent circulars',
    'Monetary policy & inflation targeting',
    'Your graduation subject deep-dive',
    'Current banking news bank',
    'Mock interview drills',
    'HR & behavioural questions',
  ],
  'AFCAT verbal ability & comprehension': [
    'Synonyms & antonyms',
    'Idioms and phrases',
    'Error detection & sentence correction',
    'Sentence improvement',
    'Reading comprehension passages',
    'Cloze test',
    'Para jumbles',
  ],
  'Military aptitude & spatial reasoning': [
    'Paper folding & cutting',
    'Paper punching & unfolding',
    'Figure formation & embedded figures',
    'Rotation of blocks',
    'Mirror & water images',
    'Pattern completion',
    'Non-verbal analogy & classification',
  ],
  'EKT · engineering knowledge (technical branches)': [
    'Branch core-paper syllabus mapping (ECE/EE/ME/CSE)',
    'ECE: networks, signals, digital electronics',
    'EE: machines, power systems, control',
    'ME: thermodynamics, strength of materials, fluid mechanics',
    'CSE: DSA, OS, DBMS, computer networks',
    'Previous EKT questions by branch',
    'Formula revision sheets & concept-to-MCQ drills',
  ],
  'English · RC, grammar & vocabulary': [
    'Long-form RC speed technique',
    'Grammar: tenses, articles, agreement',
    'Vocabulary in context',
    'Sentence correction',
    'Para completion & improvement',
    'Cloze test practice',
    'Timed sectional sets',
  ],
  'Logical reasoning · critical & analytical': [
    'Assumption questions',
    'Inference questions',
    'Strengthen / weaken arguments',
    'Causal arguments & flaws',
    'Analytical puzzles & arrangements',
    'Syllogisms & statement-conclusion',
    'Blood relations & directions speed sets',
  ],
  'Quantitative techniques · Class 10 maths, applied': [
    'Ratio, percentage & averages in passages',
    'Profit–loss & interest word problems',
    'Time–work in passage form',
    'Data tables & chart reading',
    'Speed maths shortcuts',
    'Class 10 formula revision',
  ],
  'Technical subject · GATE-paper depth in your branch': [
    'Your GATE paper syllabus, unit-mapped',
    'High-weightage units first',
    'Concept-building from a standard text',
    'Formula sheets per unit',
    'Shortcut & elimination techniques',
    'Subject-wise mock tests',
    'Revision cycles (3 passes)',
  ],
  'Engineering mathematics & general aptitude': [
    'Linear algebra: matrices, rank, eigenvalues',
    'Calculus: limits, derivatives, optimisation',
    'Probability, distributions & statistics',
    'Discrete maths: sets, graphs, combinatorics',
    'Numerical methods basics',
    'Transforms (Laplace/Z) awareness',
    'Verbal aptitude & comprehension',
    'Numerical aptitude & reasoning',
  ],
  'Previous GATE papers & subject mocks': [
    'Last 10 years’ GATE PYQs (your paper)',
    'Topic-wise weightage analysis',
    'Subject-wise sectional mocks',
    'Full GATE-pattern mocks (3 hrs)',
    'Error log by unit',
    'Final-week formula revision',
  ],
  'Interview · project, subject depth & defence awareness': [
    'Final-year project deep-dive prep',
    'Core-subject rapid-fire questions',
    'DRDO labs, missiles & programmes awareness',
    'Defence current affairs',
    'HR & behavioural questions',
    'Mock interviews with faculty-style grilling',
  ],
  'SBI Prelims · English, quant & reasoning speed sets': [
    'Reading comprehension speed sets',
    'Quant: approximation & simplification',
    'Quadratic equations & number series',
    'Data interpretation intro sets',
    'Reasoning: puzzles & seating at speed',
    'Cloze test & para jumble speed',
    'Sectional cut-off strategy',
  ],
  'SBI Mains · data interpretation & advanced reasoning': [
    'Advanced DI: caselets',
    'Missing & mixed-graph DI',
    'Complex puzzles & seating arrangements',
    'Seating: floor, box, day/month puzzles',
    'Logical reasoning & inequality',
    'Data-sufficiency speed sets',
    'High-difficulty sectional mocks',
  ],
  'SBI Mains · quantitative aptitude & English depth': [
    'Arithmetic depth (SI-CI, P&L, time-work)',
    'Number series & quadratic equations',
    'Mensuration & probability',
    'RC: long passages & inference',
    'Cloze test & para jumbles',
    'Error spotting & sentence improvement',
    'Double-fillers practice',
  ],
  'Descriptive writing · essay & letter (mains)': [
    'Essay structure & contemporary topics bank',
    'Letter formats (formal/business)',
    'Précis writing',
    'Typing speed & accuracy under timer',
    'Grammar range practice',
    'Timed descriptive mocks',
  ],
  'Psychometric test, GD & interview preparation': [
    'Psychometric test consistency strategy',
    'GD topics: banking, economy, current issues',
    'GD participation & turn-taking drills',
    'Interview: academics deep-dive',
    'Banking GK & current-affairs bank',
    'Mock GD/interview drills',
  ],
  'GAT English · grammar, vocabulary & comprehension': [
    'Spotting errors',
    'Sentence improvement',
    'Synonyms, antonyms & idioms',
    'One-word substitution',
    'Reading comprehension passages',
    'Fill-in-the-blanks & para jumbles',
    'Previous NDA English papers',
  ],
  'GAT General Knowledge · physics, chemistry & biology': [
    'Mechanics: motion, force, work-energy',
    'Light, sound, electricity & magnetism',
    'Matter, acids-bases & metals',
    'Carbon compounds basics',
    'Cell and human body systems',
    'Diseases, nutrition & everyday science',
    'Inventions & discoveries in news',
  ],
  'GAT Social Studies · history, polity & geography': [
    'Freedom struggle & modern India timeline',
    'Constitution: rights, parliament, judiciary',
    'Physical geography: landforms & climate',
    'Indian geography: rivers, soils, resources',
    'Civics: local bodies & governance',
    'Map-based questions practice',
    'Previous NDA GK papers',
  ],
  'GAT Current affairs & defence awareness': [
    'Defence exercises, ranks & commands',
    'National news (last 6 months)',
    'International relations updates',
    'Awards, sports & reports',
    'Science & technology in news',
    'Previous-year current-affairs sets',
  ],
  'SSB · screening, psychology, GTO & interview': [
    'OIR verbal & non-verbal practice',
    'PPDT story narration & discussion',
    'TAT / WAT / SRT / self-description',
    'GTO outdoor tasks & group discussions',
    'Command tasks & lecturette prep',
    'Interviewing-officer question bank',
    'Conference technique & borderline handling',
  ],
  'CBT 1 · mathematics & mental ability': [
    'Number system, HCF–LCM & percentages',
    'Ratio, proportion & partnership',
    'Averages & ageing problems',
    'Profit–loss & discount',
    'SI-CI interest problems',
    'Time, work & speed–distance',
    'Series, coding & blood relations',
  ],
  'CBT 1 · general science, GK & current affairs': [
    'Class 10 physics basics',
    'Chemistry: matter, acids-bases, metals',
    'Biology & environmental science',
    'Indian polity, history & geography basics',
    'Railway facts & current awareness',
    'Awards, sports & appointments',
    'Previous RRB CBT 1 papers',
  ],
  'CBT 2 · maths, physics & chemistry depth': [
    'Advanced Class 10 + basic Class 11–12 physics',
    'Current electricity & magnetism depth',
    'Chemistry: mole concept & equilibrium',
    'Acids-bases, metals & carbon compounds',
    'Algebra, geometry & mensuration depth',
    'Statistics & probability',
    'Numerical problem-solving speed',
  ],
  'CBT 2 · basic science, computer & trade basics': [
    'Computer fundamentals & MS Office basics',
    'Internet & networking basics',
    'Trade theory for your ITI/diploma trade',
    'Electrical/mechanical fundamentals (trade-wise)',
    'Environmental & safety awareness',
    'Previous CBT 2 trade papers',
  ],
  'CBAT · computer-based aptitude test drills': [
    'Memory test formats (numbers, shapes)',
    'Perceptual speed drills',
    'Spatial reasoning on screen',
    'Concentration & attention tests',
    'Timed CBAT simulations',
    'Previous CBAT pattern analysis',
  ],
  'Document verification & medical preparation': [
    'Certificate & category document checklist',
    'Eye-sight standards for ALP (colour vision)',
    'Medical fitness test awareness',
    'Character & police verification process',
    'Joining formalities & bond knowledge',
    'Common DV rejection reasons',
  ],
  'Language 2 · second language & classroom pedagogy': [
    'Second-language comprehension passages',
    'Grammar in context (error correction)',
    'Principles of language learning',
    'Bilingual classroom strategies',
    'Error analysis in learner language',
    'Assessment of language skills',
  ],
  'Science · Class 6–8 concepts and pedagogy (Paper 2)': [
    'Food, digestion & microorganisms',
    'Materials, metals & carbon basics',
    'Force, light, sound & electricity basics',
    'Living organisms & habitats',
    'Natural phenomena experiments',
    'Science pedagogy: inquiry & activity-based learning',
  ],
  'Previous CTET papers & mock tests': [
    'Last 8 years’ Paper 1 & 2 (set-wise)',
    'Topic-wise weightage patterns',
    'Paper 1 vs Paper 2 selection strategy',
    'Timed full mocks (150 Qs / 150 min)',
    'Error log by subject',
    'State TET pattern differences',
  ],
  'After CTET · KVS, DSSSB & state teacher recruitments': [
    'KVS PRT/TGT/PGT exam pattern',
    'KVS computer-based test structure',
    'DSSSB tier structure',
    'State TET + merit-list pathways',
    'Document & eligibility checks',
    'Interview/demo-lesson preparation',
  ],

  /* ---- certs & private IT ---- */
  'Practice exams & exam-readiness review': [
    'Timed scenario question sets',
    'Trade-off drills (cost vs performance)',
    'Well-Architected scenario practice',
    'Weak-domain error log',
    'Lab-based recall review',
    'Exam-day composure plan',
  ],
  'Network fundamentals · OSI, TCP/IP & cabling': [
    'OSI vs TCP/IP models',
    'Encapsulation & PDU flow',
    'Topologies, duplex & cabling types',
    'Binary & hexadecimal basics',
    'Collision vs broadcast domains',
    'Network device roles',
    'Cloud & virtualisation basics',
  ],
  'Routing essentials · static routes & intra-network forwarding': [
    'Routing table & longest-prefix match',
    'Static & default routes',
    'Floating static routes',
    'Administrative distance',
    'Inter-VLAN routing basics',
    'First-hop redundancy (HSRP/FHRP basics)',
    'Route summarisation intro',
  ],
  'Automation & programmability · APIs, JSON basics': [
    'REST fundamentals',
    'JSON structure reading',
    'APIs & webhooks concepts',
    'Configuration management concepts',
    'Infrastructure-as-code concepts',
    'Agile & DevOps vocabulary in context',
  ],
  'Lab drills & timed practice exams': [
    'Packet Tracer lab sets per domain',
    'Subnetting sprint drills',
    'Configuration backup/restore drills',
    'Troubleshooting scenario drills',
    'Full timed practice exams',
    'Weak-domain error log',
  ],
  'Threat-actor & attack methodology foundations': [
    'Threat actor types (nation-state, hacktivist, insider)',
    'Actor motivations & resources',
    'Recon & enumeration concepts',
    'Attack surface mapping',
    'Vulnerability scanning vs pentesting',
    'Threat intelligence basics',
    'MITRE ATT&CK framework intro',
  ],
  'Performance-based question drills & full mocks': [
    'Log-analysis PBQ drills',
    'Drag-and-drop & matching PBQs',
    'Network-diagram labelling drills',
    'Firewall rule-ordering PBQs',
    'Full timed mocks (90 Qs / 90 min)',
    'Weak-domain error log',
  ],
  'Process domain · monitoring, control & closing': [
    'Earned value management (PV/EV/AC)',
    'CPI/SPI interpretation',
    'Forecasting (EAC, ETC, VAC, TCPI)',
    'Variance & performance reporting',
    'Integrated change control & CCB',
    'Lessons learned & project closure',
    'Contract closure checklist',
  ],
  'Business environment · governance & compliance': [
    'Project governance structures',
    'PMO types & functions',
    'Benefits realisation & business value',
    'Compliance & regulatory constraints',
    'Organisational change management',
    'Ethics & sustainability basics',
  ],
  'Full 180-question mocks & application review': [
    'Timed 180-question simulations',
    'Scenario-answer elimination technique',
    'Agile/hybrid scenario drills',
    'PMI application experience writing',
    'Application audit-risk review',
    'Final-week formula & process revision',
  ],
  'Corporate issuers · capital structure & governance': [
    'Cost of capital (WACC)',
    'Capital structure theories (MM, pecking order, signalling)',
    'Dividend policy & share repurchases',
    'Working capital management',
    'Corporate governance & ESG basics',
    'Shareholder rights & activism',
    'Business models & industry analysis',
  ],
  'App Service & containers · Web Apps, ACI & AKS basics': [
    'App Service plans & scaling',
    'Deployment slots & swap',
    'Web apps for containers',
    'Container Instances (ACI) use cases',
    'AKS: nodes, pods & control plane basics',
    'Container Registry basics',
  ],
  'Backup & disaster recovery · Recovery Services vaults': [
    'Azure Backup policies',
    'Vaults, retention & restore points',
    'VM/disk/file restore options',
    'Azure Site Recovery replication',
    'File-share backup & sync centre',
    'Cross-region recovery basics',
  ],
  'Hands-on labs & official practice assessment': [
    'Portal task drills per domain',
    'Azure CLI basics',
    'Microsoft Learn path completion',
    'Official practice assessment (>70% target)',
    'Weak-domain error log',
    'Timed revision sprints',
  ],
  'Data quality, lineage & pipeline observability': [
    'Freshness checks',
    'Volume & anomaly checks',
    'Uniqueness & referential tests',
    'Schema-contract tests',
    'Distribution drift monitoring',
    'Lineage tools (OpenLineage basics)',
    'SLA alerts & on-call runbooks',
  ],
  'Docker · images, compose & registries': [
    'Dockerfile best practices',
    'Multi-stage builds & layer caching',
    'Docker Compose services & networking',
    'Volumes, bind mounts & secrets basics',
    'Registries (ECR/ACR/GCR) & pulls',
    'Image scanning & pruning',
    'Compose profiles & healthchecks',
  ],
  'Terraform · infrastructure as code fundamentals': [
    'Providers, resources & state',
    'Variables, locals & outputs',
    'Modules & reusable stacks',
    'Workspaces & environments',
    'Remote state backends & locking',
    'Plan/apply workflows & drift detection',
    'Import & taint basics',
  ],
  'Cloud for DevOps · AWS/Azure core services in practice': [
    'IAM roles & policies for pipelines',
    'VPC/subnet basics for workloads',
    'EC2/App Service deployment patterns',
    'Object storage & lifecycle',
    'Secrets management basics',
    'Security groups & network rules',
    'Cost controls, tags & budgets',
  ],
  'Monitoring, logging & incident basics · Prometheus & Grafana': [
    'Metrics, labels & recording rules',
    'Grafana dashboards that answer questions',
    'Log aggregation basics (ELK/Loki)',
    'Alert routing & escalation',
    'SLO & burn-rate alerts intro',
    'Incident runbooks & dashboards',
    'On-call etiquette & postmortems',
  ],
  'Salesforce org, Lightning & Trailhead fundamentals': [
    'Org editions & Lightning navigation',
    'Objects, fields & relationships',
    'Record types & page layouts',
    'List views & app builder basics',
    'Dev Console & Trailhead playgrounds',
    'Sandbox types overview',
    'Trailhead module plan',
  ],
  'Lightning Web Components · UI that reps actually use': [
    'LWC components & reactive properties',
    'Wire services vs imperative Apex',
    'Lightning Data Service basics',
    'Events, navigation & SLDS styling',
    'Custom record pages & activities',
    'Jest unit tests for LWC',
    'Deployment basics (SFDX)',
  ],
  'Flows & automation · record-triggered, screen & scheduled': [
    'Record-triggered flows',
    'Screen flows & approvals',
    'Scheduled paths & subflows',
    'Flow variables & data manipulation',
    'Flow debugging & error handling',
    'Legacy workflow migration',
    'Flow limits & best practices',
  ],
  'Data model, security & sharing · OWD, roles, profiles': [
    'Org-wide defaults (OWD)',
    'Sharing rules (owner-based & criteria-based)',
    'Role hierarchy & territory patterns',
    'Profiles vs permission sets',
    'Field-level security',
    'Sharing sets & guest access',
    'Transaction security basics',
  ],
  'Integrations · REST callouts, named credentials & Platform Events': [
    'REST callouts from Apex (GET/POST)',
    'Named credentials & external credentials',
    'OAuth connected apps basics',
    'Platform events & streaming basics',
    'Change Data Capture overview',
    'MuleSoft / Anypoint overview',
    'Integration patterns (request-reply, fire-and-forget)',
  ],
  'Testing & deployment · Apex tests, SFDX & change sets': [
    'Apex test classes & coverage rules (75%)',
    'Test data factories & SeeAllData pitfalls',
    'SFDX project workflow',
    'Metadata API deployments',
    'Sandbox pipeline strategy',
    'Change sets (when still used)',
    'CI basics for Salesforce',
  ],
  'Platform Developer I practice & Trailhead projects': [
    'Superbadges (Apex & problem solving)',
    'PD1 domain weightage plan',
    'Timed practice exams',
    'Weak-domain error log',
    'Hands-on org project portfolio',
    'Revision flashcards',
  ],
  'ServiceNow platform & ITSM fundamentals · instances & navigation': [
    'Instance, navigator & application menu',
    'Incidents, problems & change story',
    'Knowledge base basics',
    'Service catalog basics',
    'Update sets concept',
    'Users, groups & assignments',
    'SLA foundations',
  ],
  'Tables, forms & dictionaries · data modelling on SNOW': [
    'Task table inheritance',
    'Creating/extending tables',
    'Form sections & related lists',
    'Dictionary entries & choices',
    'References & dot-walking basics',
    'Application modules & access',
    'Data policies on tables',
  ],
  'Client scripts, UI policies & business rules': [
    'Client scripts (onLoad/onChange/onSubmit)',
    'Catalog client scripts',
    'UI policies & data policies',
    'Business rules (before/after/async)',
    'GlideAjax & client-side calls',
    'Form design best practices',
    'Transform maps basics',
  ],
  'Flow Designer & workflows · approvals that actually work': [
    'Flow triggers & actions',
    'Approval chains',
    'Subflows & reusable actions',
    'Flow variables & data pills',
    'Legacy workflows vs Flow Designer',
    'SLA definitions & breaches',
    'Debugging flows',
  ],
  'Script includes, REST & integrations': [
    'Script includes & GlideRecord',
    'REST message APIs',
    'Scheduled script executions',
    'Transform maps & data imports',
    'MID servers (concept)',
    'IntegrationHub spokes overview',
    'Event management basics',
  ],
};

const CHAPTERS_FULL: Record<string, string[]> = { ...CHAPTERS, ...ENRICHMENTS };

/** Phase-based fallback for any topic missing from the map above. */
function fallbackChapters(phase: Topic['phase']): string[] {
  if (phase === 'foundation') return ['Key terms and definitions', 'Core concepts with examples', 'Worked examples', 'Practice set', 'Revision notes'];
  if (phase === 'practice') return ['Easy practice set', 'Medium practice set', 'Timed set', 'Mistake review', 'Weak-area revision'];
  return ['Key concepts', 'Worked examples', 'Hands-on practice', 'Common mistakes', 'Apply in a small task'];
}

export function chaptersFor(name: string, phase: Topic['phase']): string[] {
  const direct = CHAPTERS_FULL[name];
  if (direct) return direct;

  // tolerate punctuation differences (·, –, /) when matching names
  const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const target = squash(name);
  const key = Object.keys(CHAPTERS_FULL).find((k) => squash(k) === target);
  if (key) return CHAPTERS_FULL[key];

  return fallbackChapters(phase);
}
