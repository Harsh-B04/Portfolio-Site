// Every piece of text on the site lives here. [Square brackets] mark things still to fill in.
// Values marked "from current site" were copied from your existing portfolio: check they're still right.

export const person = {
  name: 'Harsh Balaji',
  monogram: 'HB',
  kicker: 'Materials & manufacturing · B.Tech Mechanical, Amity University',
  intro: 'Lightweight composites for aerospace and automotive parts, and the manufacturing decisions that get them built.',
  open: 'Open to R&D roles and MS / PhD research · 2027',
  email: 'Balajiharshw12@gmail.com', // from current site
  linkedin: 'https://www.linkedin.com/in/harsh-balaji', // from current site
  cvPath: '/Harsh_Balaji_Resume.pdf',
  attrackUrl: 'https://attrack-app.balajiharshw12.workers.dev/',
  drawing: 'DWG HB-001 · Rev C',
};

export const recordSheet = [
  { label: 'Patent', value: '1', note: 'Filed · bio-composite', accent: true },
  { label: 'Book chapters', value: '2', note: 'Elsevier', accent: true },
  { label: 'Review paper', value: '1', note: 'Defence & aerospace' },
  { label: 'CGPA', value: '9.11', note: 'out of 10' },
];

export const research = {
  patent: {
    tags: ['Patent · filed', 'Sustainable materials'],
    title: 'Sustainable bio-composite [patent title]',
    body: '[One sentence: what the composite is made of, what it replaces, and the property that makes it worth protecting.]',
    meta: 'Application no. [—] · Filed [month year] · Indian Patent Office',
  },
  items: [
    { tags: ['Book chapter', 'Elsevier'], title: 'Filler-based polymer composites', meta: 'In: [book title] · [year]', link: { label: 'DOI ↗', href: '#' } },
    { tags: ['Book chapter', 'Elsevier'], title: 'Silica aerogel composites', meta: 'In: [book title] · [year]', link: { label: 'DOI ↗', href: '#' } },
    { tags: ['Review paper', 'ASTM / ISO'], title: 'Lightweight polymer composites for defence & aerospace', meta: '[Journal] · [year]', link: { label: 'Read ↗', href: '#' } },
  ],
};

export const experience = [
  {
    dates: 'May 2026 – Jul 2026', // from current site
    org: 'Hero MotoCorp',
    role: 'Procurement intern',
    body: 'Make-vs-buy and load-balancing study for cylinder block and head machining. New part development with suppliers.',
    tools: ['mvb', 'be', 'pd'],
  },
  {
    dates: 'May 2025 – Jul 2025', // from current site
    org: 'DRDO',
    role: 'Research intern',
    body: 'Built a tool that turns simulation output into visualisations engineers can read without the solver. [Lab name.]',
    tools: [],
  },
];

export const projects = [
  {
    tag: 'Web app · live', meta: 'React · Cloudflare', title: 'Attrack',
    body: 'Mock-test analytics that looks past the score.',
    actions: [{ kind: 'link', label: 'Open app ↗', href: person.attrackUrl }, { kind: 'tool', label: 'Demo · T-07', tool: 'att' }],
  },
  {
    tag: 'Award', meta: 'SAE · brakes team', title: 'Go-kart braking system',
    body: 'Emerging Team of the Year, Indian Karting Race 2025.',
    actions: [{ kind: 'tool', label: 'Brake bias · T-05', tool: 'bb' }, { kind: 'tool', label: 'Walkthrough · T-06', tool: 'kart' }],
  },
];

export const skills = [
  { label: 'Materials', text: 'Polymer composites · fillers & aerogels · ASTM / ISO test methods' },
  { label: 'Manufacturing', text: 'Make-vs-buy · capacity planning · OEE · PFMEA · control plans · ISIR' },
  { label: 'Tools', text: 'SOLIDWORKS · AutoCAD · Python · MATLAB · React · Tailwind' }, // CAD from current site
];

export const education = { degree: 'B.Tech, Mechanical Engineering', school: 'Amity University · [2023 – 2027]', cgpa: '9.11' };

export const certifications = [ // from current site
  'McKinsey Forward Program · McKinsey & Company · 2026',
  'Understanding Design · NPTEL · 2024',
  'Stress Management · NPTEL · 2024',
  'MATLAB Onramp · MathWorks · 2024',
];
