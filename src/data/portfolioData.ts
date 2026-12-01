/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  THE ONLY FILE YOU NEED TO EDIT FOR TEXT CONTENT             ║
 * ║  (images live in /public – see README.md)                    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'Sentamizhselvan S', // shown in navbar, footer, hero, about
  pageTitle: 'Sentamizhselvan S – Mobile App & Full Stack Developer', // browser tab title
  role: 'Mobile App & Full Stack Developer · Chennai', // footer subtitle
  email: 'sentamizhselvan.in@gmail.com',
  location: 'Chennai, India',
  // digits only, with country code, no + or spaces (e.g. 919876543210)
  phone: '919786723862',
  phoneDisplay: '+91 97867 23862', // how the number is shown on the Contact section
  whatsappMessage: 'Hi Sentamizhselvan, I visited your portfolio and would like to get in touch.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'KERPLUNKMEDIA • CHENNAI',
  headline: 'SENTAMIZH\nSELVAN S', // big text, use CAPS (\n = line break)
  roles: ['MOBILE APP DEVELOPER', 'FULL STACK DEVELOPER'] as [string, string],
  tagline: 'I build cross-platform mobile apps with React Native and Expo, backed by React, Next.js and Node.js.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: `${import.meta.env.BASE_URL}assets/hero-red-bg.jpg`, // 1920x1080, subject on the RIGHT side
  imageAlt: 'Portrait of Sentamizhselvan S',
  imagePosition: '84% center', // CSS object-position fallback
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'I BUILD CROSS-PLATFORM MOBILE APPS',
  redWords: ['MOBILE', 'APPS'], // words highlighted in red
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'Mobile · Frontend · Full Stack',
  portrait: `${import.meta.env.BASE_URL}media/profile.webp`, // 4:5 portrait photo
  portraitAlt: 'Portrait of Sentamizhselvan S',
  portraitCaption: 'Mobile & Full Stack Developer', // small red text under the name on the photo
  paragraphs: [
    'I am a Mobile App Developer and Full Stack Developer at KerplunkMedia Software Technology in Chennai, with a BE in Computer Science (2025). I build cross-platform apps with React Native and Expo, and web apps with React.js, Next.js and Node.js.',
    'I have worked on apps live on Google Play (PaisaPop, Focura, LawFinder and BoothMaven, which also has a web platform), the Clocked HRMS website, and my own project Quotal. I care about offline-first design, reusable components and reliable API integration.',
    'Before that I trained as a Full Stack Developer at Mercury Minds Software Technology in Chennai (Dec 2025 – Jun 2026), working across the full software lifecycle: requirements, design, development, testing and deployment.',
  ],
  technologies: [
    'React Native',
    'Expo',
    'Flutter (learning)',
    'React.js',
    'Next.js',
    'Redux',
    'TypeScript',
    'JavaScript',
    'Node.js',
    'Express.js',
    'Python',
    'Java',
    'MongoDB',
    'MySQL',
    'SQLite',
    'Tailwind CSS',
    'AWS (EC2)',
  ],
  focus: ['Cross-platform mobile apps', 'Offline-first architecture', 'REST API integration'],
};

/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/sentamizh007' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/sentamizhselvan-s-3b90b2287' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS (6 cards look best) ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'Mobile Apps', category: 'React Native · RN CLI · Expo · Flutter · Riverpod', level: 'Advanced' },
  { name: 'Frontend', category: 'React · Next.js · Redux · Tailwind · HTML5 · CSS3 · Manifest V3', level: 'Advanced' },
  { name: 'Backend', category: 'Node.js · Express · REST APIs · Flask · Spring Boot', level: 'Proficient' },
  { name: 'Databases & Auth', category: 'MongoDB · MySQL · SQLite · JWT', level: 'Proficient' },
  { name: 'Languages', category: 'JavaScript (ES6+) · TypeScript · Python · Java', level: 'Proficient' },
  { name: 'Tools & Cloud', category: 'Git · GitHub · AWS EC2 · Postman · Playwright', level: 'Proficient' },
];

/* ───────────── 6b. TECH STACK STRIP (logos under the skills) ─────────────
 * Names with a built-in logo: React, Expo, Next.js, TypeScript, JavaScript, Node.js, MongoDB,
 * SQLite, Tailwind CSS, Python, FastAPI, PostgreSQL, Supabase, Three.js, GSAP.
 * Any other name still shows as a lettered badge. */
export const TECH_STACK: string[] = [
  'React',
  'Expo',
  'TypeScript',
  'JavaScript',
  'Next.js',
  'Node.js',
  'Express',
  'MongoDB',
  'SQLite',
  'Tailwind CSS',
  'Python',
  'AWS',
];

/* ───────────── 7. PROJECTS ─────────────
 * Thumbnails: project-<n>-1.jpg, -2.jpg, -3.jpg in /public/assets/thumbnails/
 * (card cycles through 1-3). Set poster to the "-1.jpg" file.
 * Add liveUrl / repoUrl to show "View Live" / "View Code" buttons.
 * 6 or 9 projects fill the 3D grid best. */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'clocked-hrms',
    kind: 'software',
    title: 'Clocked HRMS',
    subtitle: 'India-first HRMS for attendance, leave and payroll',
    category: 'Web Platform',
    poster: `${import.meta.env.BASE_URL}assets/thumbnails/project-1-1.jpg`,
    description:
      'An India-first workforce management platform covering GPS attendance, offline-ready punches, leave workflows and payroll-ready records in one workspace.',
    tags: ['HRMS', 'GPS attendance', 'Leave', 'Payroll'],
    liveUrl: 'https://goclocked.com',
  },
  {
    id: 'paisapop',
    kind: 'software',
    title: 'PaisaPop',
    subtitle: 'Expense tracker with AI spending insights',
    category: 'Mobile App',
    poster: `${import.meta.env.BASE_URL}assets/thumbnails/project-2-1.jpg`,
    description:
      'An Android expense tracker for logging spends in seconds, with visual analytics, budgets, searchable history and AI-powered spending insights. Live on Google Play with 500+ downloads.',
    tags: ['Expense tracking', 'Analytics', 'Budgets', 'AI insights'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.paisapop',
  },
  {
    id: 'focura',
    kind: 'software',
    title: 'Focura',
    subtitle: 'Pomodoro focus app with ambient sounds and AI planning',
    category: 'Mobile App',
    poster: `${import.meta.env.BASE_URL}assets/thumbnails/project-3-1.jpg`,
    description:
      'A focus app with a neon Pomodoro timer, ambient soundscapes (rain, forest, white noise), streaks and stats, and an AI task planner that turns goals into short focus sprints. Live on Google Play.',
    tags: ['Pomodoro', 'Soundscapes', 'AI planner', 'Analytics'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.focura.mobile',
  },
  {
    id: 'lawfinder',
    kind: 'software',
    title: 'LawFinder',
    subtitle: 'Indian law search, offline library and daily quiz',
    category: 'Mobile App',
    poster: `${import.meta.env.BASE_URL}assets/thumbnails/project-4-1.jpg`,
    description:
      'An Android app to search 500+ Indian laws (IPC, BNS, IT Act and more) with definitions and punishments, save them for offline access, and take a daily legal quiz. Available in English, Hindi and Tamil.',
    tags: ['Law search', 'Offline access', 'Quiz', '3 languages'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.sentamizh.lawfinder',
  },
  {
    id: 'quotal',
    kind: 'software',
    title: 'Quotal',
    subtitle: 'Quote generator mobile app for iOS and Android',
    category: 'Mobile App',
    poster: `${import.meta.env.BASE_URL}assets/thumbnails/project-5-1.jpg`,
    description:
      'A cross-platform app for discovering, saving and sharing quotes. Favorites are stored on-device with SQLite so they work offline, and it supports multiple languages and custom themes.',
    tags: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'i18next'],
    repoUrl: 'https://github.com/sentamizh007',
  },
  {
    id: 'boothmaven',
    kind: 'software',
    title: 'BoothMaven',
    subtitle: 'Event booth booking platform: web and mobile app',
    category: 'Web & Mobile App',
    poster: `${import.meta.env.BASE_URL}assets/thumbnails/project-6-1.jpg`,
    description:
      'An event booth booking platform with a responsive web app and an Android companion app for contacts, meetings, lists and QR / business-card scanning. The web app uses reusable components and code-splitting for fast loads, with external APIs for dynamic event data and real-time booking updates.',
    tags: ['React.js', 'Next.js', 'Tailwind CSS', 'REST APIs', 'Mobile app'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.boothmaven',
    repoUrl: 'https://github.com/sentamizh007',
  },
];

/* ───────────── 8. SERVICES (price chip shows the stack instead of a price) ───────────── */
export const SERVICES_PRICING = [
  { id: 'service-1', title: 'Cross-platform mobile apps', priceLabel: 'Built with', price: 'React Native · Expo', featured: true },
  { id: 'service-2', title: 'Offline-first app architecture', priceLabel: 'Storage', price: 'SQLite', featured: false },
  { id: 'service-3', title: 'Frontend web apps', priceLabel: 'Built with', price: 'React.js · Next.js', featured: false },
  { id: 'service-4', title: 'REST APIs & backends', priceLabel: 'Built with', price: 'Node.js · Express', featured: false },
  { id: 'service-5', title: 'Auth & data modeling', priceLabel: 'Using', price: 'JWT · MongoDB · SQL', featured: false },
] as const;

/* ───────────── 9. HEADLINE NUMBERS (under hero) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 6, suffix: '', label: 'Projects Built' },
  { id: 'stat-2', value: 4, suffix: '', label: 'Apps Live On Google Play' },
  { id: 'stat-3', value: 500, suffix: '+', label: 'Play Store Downloads' },
] as const;

/* ───────────── 10. EXPERIENCE & EDUCATION (from the resume) ───────────── */
export const RESUME_URL = '/Sentamizhselvan_Resume.pdf'; // file lives in /public

export const EXPERIENCE = [
  {
    role: 'Mobile App Developer & Full Stack Developer',
    company: 'KerplunkMedia Software Technology',
    location: 'Chennai, India',
    period: 'Present',
    points: [
      'Building and shipping Android apps on Google Play, including PaisaPop and Focura.',
      'Working across mobile (React Native, Expo) and full stack (React, Next.js, Node.js) development.',
    ],
  },
  {
    role: 'Full Stack Developer Trainee',
    company: 'Mercury Minds Software Technology',
    location: 'Chennai, India',
    period: 'Dec 2025 – Jun 2026',
    points: [
      'Completed an intensive 6-month full-stack training program covering the complete SDLC: requirements, design, development, testing and deployment.',
      'Built and maintained responsive web and cross-platform mobile UI modules with React.js, Next.js and React Native, improving component reusability.',
      'Partnered with senior engineers in code reviews to design reusable, standards-compliant UI components, reducing duplicate code across the codebase.',
      'Integrated frontend and mobile interfaces with backend REST APIs, ensuring reliable data flow and reducing page load and response issues.',
    ],
  },
] as const;

export const EDUCATION = [
  {
    school: 'Saraswathy College of Engineering and Technology',
    degree: 'B.E., Computer Science & Engineering',
    period: '2022 – 2025',
    score: 'CGPA 8.6',
  },
  {
    school: 'Raja Desingh Polytechnic College',
    degree: 'Diploma in Mechanical Engineering',
    period: '2020 – 2022',
    score: '89%',
  },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
