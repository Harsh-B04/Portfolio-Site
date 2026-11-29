export const portfolioData = {
  personal: {
    name: "Harsh",
    surname: "Balaji",
    fullName: "Harsh Balaji",
    initials: "HB",
    role: "Mechanical Engineering Student",
    tagline: "Research. Design. Build. Repeat.",
    heroSubhead: "Research. Design. Build. Repeat.",
    email: "Balajiharshw12@gmail.com",
    location: "Gurgaon, Haryana",
    university: "Amity University, Noida",
    cgpa: "9.11 / 10",
    expectedGraduation: "2027",
    linkedin: "https://www.linkedin.com/in/harsh-balaji",
    // Replace with the Cloudflare address once the new Attrack is deployed (also in projects below).
    attrackLive: "https://attrack-app.balajiharshw12.workers.dev/",
    
    aboutParagraphs: [
      "I work across the full R&D cycle — from formulating and testing new materials, to designing physical systems, to figuring out how either one actually gets built.",
      "That's meant testing a bio-composite from raw formulation to failure data, reviewing next-generation composites for defence and aerospace, building a simulation-to-visualisation pipeline at DRDO, and designing and fabricating a go-kart's braking system and chassis from the ground up. At Hero MotoCorp, I took that same instinct into manufacturing strategy — deciding whether a component should be built in-house or sourced out.",
      "Currently finishing a B.Tech in Mechanical Engineering at Amity University, Noida (CGPA 9.11/10)."
    ],
    
    summary: "I work across the full R&D cycle — from formulating and testing new materials, to designing physical systems, to figuring out how either one actually gets built. That's meant testing a bio-composite from raw formulation to failure data, reviewing next-generation composites for defence and aerospace, building a simulation-to-visualisation pipeline at DRDO, and designing and fabricating a go-kart's braking system and chassis from the ground up. At Hero MotoCorp, I took that same instinct into manufacturing strategy — deciding whether a component should be built in-house or sourced out. Currently finishing a B.Tech in Mechanical Engineering at Amity University, Noida (CGPA 9.11/10)."
  },

  ribbon: [
    "Bio-Composite Patent Filed",
    "Hero MotoCorp Procurement Internship",
    "DRDO Research Internship",
    "Lightweight Polymer Composites Review",
    "Silica Aerogel Book Chapter",
    "Attrack Exam Analytics Platform",
    "SAE Go-Kart Brakes & Chassis",
    "ASTM/ISO Mechanical Testing",
    "SOLIDWORKS & AutoCAD",
    "Python & MATLAB"
  ],

  heroStats: [
    { number: "9.11", label: "CGPA" },
    { number: "1", label: "Review Paper" },
    { number: "2", label: "Book Chapters" },
    { number: "1", label: "Patent Filed" }
  ],

  aboutCards: [
    {
      title: "Sustainable Bio-Composites (Patent)",
      desc: "Filed patent covering material formulation, experimental testing and characterisation of mechanical, physical and dynamic properties."
    },
    {
      title: "Literature-Based Composites Research",
      desc: "Co-authored a review paper consolidating ASTM/ISO test methodology and two book chapters synthesizing published findings on aerogels and filler-based composites (in production — Elsevier & Taylor & Francis)."
    },
    {
      title: "Hero MotoCorp Procurement Internship",
      desc: "Led the operational load balancing and make–buy strategy study for cylinder block and head lines, evaluating supplier capacity and machining transfer."
    },
    {
      title: "DRDO Research Internship",
      desc: "Built an integration utility bridging a simulation core and an external visualisation interface, removing manual data hand-off."
    }
  ],

  research: {
    patent: {
      title: "Sustainable Bio-Composite Material",
      status: "Patent Filed",
      timeline: "Jun 2024 – Apr 2025",
      type: "Original Hands-on Experimental Work",
      body: "Material formulation, experimental testing and characterisation of mechanical, physical and dynamic properties. [Original experimental work.]",
      tags: ["Bio-Composites", "Material Formulation", "Experimental Characterisation"]
    },
    reviewPaper: {
      title: "Lightweight Polymer Composites for Defence & Aerospace",
      status: "Manuscript complete, submitting Aug 2026",
      timeline: "Submitting Aug 2026",
      type: "Literature Review (Not Original Data)",
      body: "Reviewed nanofiller-reinforced GFRP/CFRP systems from published literature and consolidated ASTM/ISO test methodology (D3039, D5961, C297, ISO 527) into a material-selection roadmap. [Literature review, not original data.]",
      tags: ["GFRP/CFRP", "Literature Review", "ASTM/ISO Standards"]
    },
    bookChapters: [
      {
        id: "CHAPTER-1",
        title: "Filler-Based Composites for Automotive and Aerospace",
        status: "In production with Taylor & Francis",
        timeline: "Jun 2025 – Present",
        type: "Literature-Based Synthesis",
        body: "Co-authored book chapter reviewing and synthesizing published literature on filler-based composites for automotive and aerospace applications. [Literature-based, not original experimental data.]",
        tags: ["Filler-Based Composites", "Literature Synthesis", "Taylor & Francis", "Automotive & Aerospace"]
      },
      {
        id: "CHAPTER-2",
        title: "Multifunctional Properties of Silica Aerogel Composites",
        status: "In production with Elsevier",
        timeline: "Jun 2025 – Present",
        type: "Literature-Based Synthesis",
        body: "Synthesis of published findings on thermal conductivity, mechanical reinforcement, and drying-route effects in silica–polyurethane aerogel systems. [Literature-based, not original experimental data.]",
        tags: ["Silica Aerogels", "Literature Synthesis", "Elsevier"]
      }
    ]
  },

  experience: [
    {
      role: "Summer Intern — Procurement",
      org: "Hero MotoCorp Ltd.",
      period: "May 2026 – Jul 2026",
      location: "Gurgaon",
      bullets: [
        "Led the Operational Load Balancing & Make–Buy Strategy study for cylinder block and head lines — benchmarked supplier capacity, machine utilisation, quality and delivery performance against in-house capability to guide production re-allocation.",
        "Built the cost–capacity case for transferring machining (milling, boring, honing, inspection) to a qualified supplier; supported process verification, equipment relocation and trial-production validation.",
        "Ran supplier evaluation and part development for an additional engine component, coordinating across procurement, quality and logistics."
      ],
      tags: ["Procurement", "Make–Buy Strategy", "Load Balancing", "Capacity Analysis"]
    },
    {
      role: "Research Intern",
      org: "Defence Research & Development Organisation (DRDO)",
      period: "May 2025 – Jul 2025",
      location: "New Delhi",
      bullets: [
        "Built an integration utility bridging a simulation core and an external visualisation interface, removing a manual data hand-off between the two systems."
      ],
      tags: ["Simulation Integration", "Data Integration", "DRDO"]
    }
  ],

  projects: [
    {
      title: "Attrack — AI-assisted exam performance analytics",
      org: "Cloudflare Workers · D1 · R2 · Workers AI",
      period: "2025 – Present",
      liveUrl: "https://attrack-app.balajiharshw12.workers.dev/",
      bullets: [
        "Built and deployed a platform that analyses how a test is taken, not just the score — per-question time, answer revisits, confidence vs. actual correctness, guess accuracy, skips, and mid-session disengagement.",
        "Detects attempt collapse after a run of hard questions, late-test fatigue and tab switches, and breaks marks lost down by topic and mistake type, driving a test → observe → hypothesise → experiment loop.",
        "Rebuilt in 2026 on Cloudflare: patterns for 14 exams (JEE, NEET, GATE, CAT, GRE and others), timed and locked sections, cross-device sync, shareable reports and an AI coach, in a 47 KB main bundle."
      ],
      tags: ["Exam Analytics", "Behavioral Insights", "Cloudflare", "AI Coach"]
    },
    {
      title: "Brakes Team — Go-Kart",
      org: "SAE Club, Amity University",
      period: "Oct 2024 – Nov 2025",
      badge: "Emerging Team of the Year, Indian Karting Race 2025 (ISIE)",
      bullets: [
        "Designed and fabricated the braking system and chassis (cutting, welding, machining, assembly)."
      ],
      tags: ["Braking System", "Chassis Fabrication", "SAE Karting"]
    }
  ],

  skills: [
    {
      category: "CAD / CAE",
      items: [
        { name: "SOLIDWORKS" },
        { name: "AutoCAD" }
      ]
    },
    {
      category: "Programming & Analysis",
      items: [
        { name: "Python" },
        { name: "MATLAB" },
        { name: "C" },
        { name: "C++" },
        { name: "Advanced Excel" }
      ]
    },
    {
      category: "Domain Expertise",
      items: [
        { name: "Composite Characterization" },
        { name: "ASTM/ISO Testing" },
        { name: "Manufacturing Strategy" }
      ]
    }
  ],

  education: [
    {
      degree: "B.Tech Mechanical Engineering",
      institution: "Amity University, Noida",
      period: "Expected 2027",
      grade: "CGPA 9.11/10",
      details: null
    },
    {
      degree: "CBSE Class XII",
      institution: "Kalka Public School, Delhi",
      period: "2022",
      grade: "85%",
      details: "Subject topper, Engineering Graphics"
    },
    {
      degree: "CBSE Class X",
      institution: "Kalka Public School, Delhi",
      period: "2020",
      grade: "83%",
      details: null
    }
  ],

  certifications: [
    { name: "McKinsey Forward Program", issuer: "", year: "2026" },
    { name: "Understanding Design — NPTEL", issuer: "", year: "2024" },
    { name: "Stress Management — NPTEL", issuer: "", year: "2024" },
    { name: "MATLAB Onramp", issuer: "", year: "2024" }
  ],

  activities: [
    { role: "Organizing Committee", event: "FLAME 2024 & FLUTE 2025" },
    { role: "Member", event: "Mechinnovate & Cultural Clubs, Amity University" },
    { role: "Volunteer educator", event: "Little Seeds NGO" }
  ]
};
