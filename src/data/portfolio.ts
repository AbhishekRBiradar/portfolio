import type {
  AchievementItem,
  ExpertiseCategory,
  SocialLinkItem,
  TimelineEntry,
} from '../types/portfolio';

export const SITE_META = {
  brand: 'AB',
  brandDot: '.',
  roleLabel: 'AI / ML ENGINEER',
  fullName: 'Abhishek R Biradar',
  location: 'BASED IN BENGALURU, INDIA',
  scrollCue: 'SCROLL TO EXPLORE',
  email: 'abhishekrbiradar908a@gmail.com',
  mailto: 'mailto:abhishekrbiradar908a@gmail.com',
  resumeRequestMailto:
    'mailto:abhishekrbiradar908a@gmail.com?subject=Resume%20Request%20%E2%80%94%20Abhishek%20R%20Biradar&body=Hi%20Abhishek%2C%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20request%20a%20copy%20of%20your%20resume.',
  heroSectionTag: '01 / INTRODUCTION',
  heroDisciplines: ['AI / ML', 'SOFTWARE', 'PRODUCTS', 'SYSTEMS'],
  heroHeadline: {
    line1: 'I BUILD THINGS',
    line2Left: 'THAT',
    line2Highlight: 'MATTER',
    line3Left: 'TO THE',
    line3Highlight: 'WORLD.',
  },
  heroDescription:
    "I'm Abhishek — an AI/ML engineering student and software developer building intelligent systems, useful products and practical solutions.",
};

export const NAV_ITEMS = [
  { id: 'hero', label: 'Home', hash: '#hero' },
  { id: 'work', label: 'Work', hash: '#work' },
  { id: 'about', label: 'About', hash: '#about' },
  { id: 'experience', label: 'Experience', hash: '#experience' },
];

export const ABOUT_CONTENT = {
  sectionIndex: '03 / ABOUT',
  headingLine1: 'CURIOSITY DRIVES THE BUILD.',
  headingLine2: 'ENGINEERING MAKES IT REAL.',
  lead:
    'I am pursuing a B.Tech in Artificial Intelligence & Machine Learning and am interested in developing intelligent systems, software products, and practical engineering solutions.',
  paragraphs: [
    'At Vijaya Vittala Institute of Technology in Bengaluru, my coursework in machine learning, computer vision, and algorithms sparked a habit of shipping complete software around every model I study—moving ideas out of static notebooks into interfaces, APIs, and mobile runtimes.',
    'Working across Python ML pipelines, TypeScript web applications, and Flutter Android software keeps me close to real constraints: latency on mobile hardware, vector index accuracy under noisy lighting, local-network fault recovery, and explainable operational trade-offs.',
    'Real-world exposure to last-mile delivery operations also shaped how I approach engineering problems—building systems like Logicommerce AI and MerchantOps AI that respect physical capacity, deadlines, and measurable decision clarity.',
  ],
  focusAreas: [
    { label: 'ACADEMIC TRACK', value: 'B.Tech in Artificial Intelligence & Machine Learning' },
    { label: 'CORE INTERESTS', value: 'Applied ML, Computer Vision, Local-First & Distributed Software' },
    { label: 'ENGINEERING APPROACH', value: 'End-to-End Products, Explainable Models, Offline Reliability' },
  ],
};

export const EXPERTISE_CATEGORIES: ExpertiseCategory[] = [
  {
    index: '01',
    title: 'PROGRAMMING',
    items: ['Python', 'Java', 'C', 'C++', 'TypeScript'],
  },
  {
    index: '02',
    title: 'AI / MACHINE LEARNING',
    items: ['XGBoost', 'YOLOv8', 'InsightFace', 'SHAP', 'OpenCV'],
  },
  {
    index: '03',
    title: 'FRONTEND / MOBILE',
    items: ['React', 'TypeScript', 'Flutter', 'Dart', 'HTML', 'CSS'],
  },
  {
    index: '04',
    title: 'BACKEND / DATA',
    items: ['FastAPI', 'Flask', 'Firebase', 'FAISS', 'Pandas'],
  },
  {
    index: '05',
    title: 'TOOLS / INFRASTRUCTURE',
    items: ['Git', 'GitHub', 'Docker', 'AWS fundamentals', 'Azure fundamentals'],
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'education-btech',
    type: 'EDUCATION',
    period: 'ONGOING',
    title: 'B.Tech — Artificial Intelligence & Machine Learning',
    organization: 'Vijaya Vittala Institute of Technology',
    location: 'Bengaluru, India',
    description:
      'Undergraduate engineering degree focused on machine learning theory, computer vision, data structures, operating systems, and applied software engineering.',
    highlights: [
      'Applied research and engineering builds across computer vision (SmartAttend AI), risk/decision intelligence (MerchantOps AI), and logistics optimization (Logicommerce AI).',
      'Active builder combining Python AI backends with TypeScript web interfaces and native-bridged Flutter mobile apps.',
    ],
  },
  {
    id: 'event-innovex',
    type: 'EVENT ORGANIZATION',
    period: '2026',
    title: 'INNOVEX 2026 Project Expo',
    organization: 'Department of Artificial Intelligence & Machine Learning — Vijaya Vittala Institute of Technology',
    location: 'Bengaluru, India',
    description:
      'Contributed to organizing and coordinating the department-level technical project exposition showcasing student engineering prototypes and applied AI systems.',
    highlights: [
      'Coordinated project showcase logistics, technical team readiness, and demonstration scheduling within the AI & ML department.',
      'Supported peer teams in structuring live system walkthroughs and technical presentation clarity.',
    ],
  },
  {
    id: 'experience-delhivery',
    type: 'EXPERIENCE',
    period: 'OPERATIONS',
    title: 'Delivery Business Partner',
    organization: 'Delhivery',
    location: 'Bengaluru, India',
    description:
      'Independent last-mile logistics and parcel delivery operations role—managing physical hub-to-doorstep fulfillment workflows rather than software engineering.',
    highlights: [
      'Executed daily parcel sorting, route sequencing across local delivery zones, manifest verification, and doorstep customer handoffs.',
      'Gained firsthand operational exposure to failed-attempt friction, cash-on-delivery coordination, and return-to-origin (RTO) edge cases that later informed logistics and merchant-risk software concepts.',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'vtu-hackathon-2026',
    index: '01',
    event: 'VTU State-Level Hackathon',
    distinction: '2nd Place Winner',
    location: 'Chikkaballapur',
    year: '2026',
  },
  {
    id: 'bts-2025',
    index: '02',
    event: 'Bengaluru Tech Summit (BTS)',
    distinction: 'Business Delegate',
    location: 'Bengaluru',
    year: '2025',
  },
  {
    id: 'startup-mahakumbh-2025',
    index: '03',
    event: 'Startup Mahakumbh',
    distinction: 'Future Entrepreneur',
    location: 'Pragati Maidan, New Delhi',
    year: '2025',
  },
];

export const CONTACT_CONTENT = {
  sectionIndex: '06 / CONTACT',
  headingLine1: 'HAVE A GOOD PROBLEM?',
  headingLine2: "LET'S MAKE SOMETHING MATTER.",
  subtext:
    'Open to AI/ML engineering internships, software development collaborations, and conversations around practical intelligent systems.',
};

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    label: 'GitHub',
    handle: 'github.com/AbhishekRBiradar',
    href: 'https://github.com/AbhishekRBiradar',
    prominence: 'primary',
  },
  {
    label: 'LinkedIn',
    handle: 'in/abhishek-r-biradar',
    href: 'https://www.linkedin.com/in/abhishek-r-biradar/',
    prominence: 'primary',
  },
  {
    label: 'LeetCode',
    handle: 'leetcode.com/u/ZgJf0S6inS',
    href: 'https://leetcode.com/u/ZgJf0S6inS/',
    prominence: 'technical',
  },
  {
    label: 'Instagram',
    handle: '@abhishek_r_biradar',
    href: 'https://www.instagram.com/abhishek_r_biradar/',
    prominence: 'discreet',
  },
];
