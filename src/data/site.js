// Every piece of text on the site lives here. Checked against the Nov 2026 CV.

export const person = {
  name: 'Harsh Balaji',
  monogram: 'HB',
  kicker: 'Materials & manufacturing · B.Tech Mechanical, Amity University',
  intro: 'Lightweight composites for aerospace and automotive parts, and the manufacturing decisions that get them built.',
  open: 'Open to R&D roles',
  email: 'Balajiharshw12@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harsh-balaji',
  github: 'https://github.com/Harsh-B04',
  cvPath: '/Harsh_Balaji_CV.pdf',
  attrackUrl: 'https://attrack-app.balajiharshw12.workers.dev/',
  plannerUrl: 'https://planner.balajiharshw12.workers.dev/',
  drawing: 'DWG HB-001 · Rev C',
};

export const recordSheet = [
  { label: 'Patent', value: '1', note: 'Filed · bio-composite', accent: true },
  { label: 'Book chapters', value: '2', note: 'Elsevier · Taylor & Francis', accent: true },
  { label: 'Review paper', value: '1', note: 'Defence & aerospace' },
  { label: 'CGPA', value: '9.11', note: 'out of 10' },
];

export const research = {
  patent: {
    tags: ['Patent · filed', 'Sustainable materials'],
    title: 'Sustainable bio-composite material',
    body: 'Material formulation, experimental testing and characterisation of mechanical, physical and dynamic properties.',
    meta: 'Jun 2024 – Apr 2025',
  },
  items: [
    { tags: ['Book chapter', 'Taylor & Francis'], title: 'Filler-based composites for automotive and aerospace', meta: 'Co-authored' },
    { tags: ['Book chapter', 'Elsevier'], title: 'Optical, thermal, mechanical and dielectric properties of silica aerogel composites', meta: 'Co-authored' },
    { tags: ['Review paper', 'ASTM / ISO'], title: 'Lightweight polymer composites for defence & aerospace', meta: 'Manuscript complete · submitting Dec 2026' },
  ],
};

export const experience = [
  {
    dates: 'May 2026 – Jul 2026',
    org: 'Hero MotoCorp',
    role: 'Summer intern',
    body: 'Team study on load balancing and make-vs-buy for the cylinder block and head lines. Built the cost and capacity case for moving machining to a qualified supplier, and ran supplier evaluation and part development for another engine component.',
    tools: ['mvb', 'be'],
  },
  {
    dates: 'May 2025 – Jul 2025',
    org: 'DRDO',
    role: 'Research intern',
    body: 'Developed an internal utility that connects a simulation core to an external visualisation interface.',
    tools: [],
  },
];

export const projects = [
  {
    tag: 'Web app · live', meta: 'Preact · Cloudflare', title: 'Attrack',
    body: 'Mock-test analytics that looks at how a test was taken, not just the score: time per question, revisits, confidence against correctness, and where attention dropped.',
    actions: [{ kind: 'link', label: 'Open app ↗', href: person.attrackUrl }, { kind: 'tool', label: 'Demo · T-06', tool: 'att' }],
  },
  {
    tag: 'Web app · live', meta: 'AI · Cloudflare', title: 'Planner',
    body: 'An AI journal that turns what you write into a timed plan for the day, and learns from finished sessions how long your tasks really take.',
    actions: [{ kind: 'link', label: 'Open app ↗', href: person.plannerUrl }],
  },
  {
    tag: 'Award', meta: 'SAE · brakes team', title: 'Go-kart braking system',
    body: 'Designed and built the braking system and chassis. Emerging Team of the Year, Indian Karting Race 2025.',
    actions: [{ kind: 'tool', label: 'Brake bias · T-04', tool: 'bb' }, { kind: 'tool', label: 'Walkthrough · T-05', tool: 'kart' }],
  },
];

export const skills = [
  { label: 'Manufacturing', text: 'Make-vs-buy · capacity planning · supplier evaluation' },
  { label: 'CAD / CAE', text: 'SOLIDWORKS · AutoCAD · Ansys · OpenFOAM' },
  { label: 'Programming & analysis', text: 'Python · MATLAB · C · C++ · Advanced Excel' },
];

export const education = { degree: 'B.Tech, Mechanical Engineering', school: 'Amity University, Noida · expected 2027', cgpa: '9.11' };

export const certifications = [
  { name: 'Six Sigma', by: 'NPTEL · 2026' },
  { name: 'McKinsey Forward Program', by: 'McKinsey & Company · 2026' },
  { name: 'Understanding Design', by: 'NPTEL · 2024' },
  { name: 'Stress Management', by: 'NPTEL · 2024' },
  { name: 'MATLAB Onramp', by: 'MathWorks · 2024' },
];
