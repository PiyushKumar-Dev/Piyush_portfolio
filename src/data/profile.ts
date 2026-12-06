// Single source of truth for all site content.
// Project features are taken from each project's actual repository code.

export const profile = {
  name: 'Piyush Kumar',
  initials: 'PK',
  roles: ['Software Engineer', 'Full-Stack Developer', 'Problem Solver'],
  location: 'Bengaluru, India',
  availability: 'Open to Software Engineering Opportunities',
  headline: 'Building ideas into software.',
  subheading:
    "I'm Piyush Kumar, a software developer passionate about solving problems, building full-stack applications, and exploring technology.",
  summary:
    'Software engineering undergraduate with strong foundations in data structures, algorithms and object-oriented programming. Hands-on experience building backend systems and full-stack applications — including a real-time telemetry-parsing and offline mapping system built at ISRO.',
  email: 'piyushshrivastav646p@gmail.com',
  resumeUrl: './resume.pdf',
  links: {
    github: 'https://github.com/PiyushKumar-Dev',
    linkedin: 'https://www.linkedin.com/in/piyush-kumar-70073b204',
    leetcode: 'https://leetcode.com/u/piyushdeshi01/',
    codechef: 'https://www.codechef.com/users/charm_sail_01',
  },
  education: {
    degree: 'B.E. Electronics Engineering (VLSI Design & Technology)',
    school: 'Bangalore Institute of Technology',
    period: '2023 – 2027',
    cgpa: '8.3',
  },
} as const

export const experience = {
  org: 'ISRO',
  unit: 'U R Rao Satellite Centre',
  group: 'Communication Systems Group',
  location: 'Bengaluru, India',
  role: 'Software Engineering Intern',
  team: 'Vehicle Tracking System GUI',
  period: 'Jul 2026 – Aug 2026',
  repo: 'https://github.com/PiyushKumar-Dev/Real-Time-Ground-Tracker',
  summary:
    'As the sole intern on the project, I independently designed and built the software architecture for an end-to-end real-time vehicle tracking system — telemetry decoding, a map-serving backend and a live frontend, integrated into one working pipeline.',
  highlights: [
    {
      title: 'Telemetry parser',
      body: 'Extracts timestamp, latitude, longitude and altitude from telemetry strings arriving every 10 seconds, with a data generator to simulate live feeds during development.',
    },
    {
      title: 'Validation & error handling',
      body: 'Detects and rejects malformed packets (e.g. non-numeric values in numeric fields); debugged and refined against real-world data to keep the pipeline reliable on corrupted input.',
    },
    {
      title: 'Offline map server',
      body: 'Flask backend serving map tiles from SQLite/MBTiles with a Leaflet.js frontend for Bengaluru at zoom levels 10–19 — no internet connectivity required.',
    },
    {
      title: 'End-to-end integration',
      body: 'Integrated and validated the full system end to end with real vehicle data.',
    },
  ],
  facts: [
    { k: 'Role', v: 'Sole intern' },
    { k: 'Telemetry rate', v: '1 packet / 10 s' },
    { k: 'Map zoom', v: 'Levels 10–19' },
    { k: 'Internet', v: 'Not required' },
  ],
  stack: ['Python', 'Flask', 'SQLite', 'MBTiles', 'Leaflet.js', 'JavaScript', 'OpenStreetMap'],
}

export type PreviewKind = 'wanderlust' | 'gharkakhana' | 'uav' | 'tracker' | 'auth' | 'givepost'

export type Project = {
  id: string
  title: string
  tagline: string
  description: string
  features?: string[]
  stack: string[]
  github?: string
  demo?: string
  featured?: boolean
  preview: PreviewKind
  image?: string // optional real screenshot in /public/projects/ — replaces the illustrated preview
  label?: string
  badge?: string
}

export const projects: Project[] = [
  {
    id: 'wanderlust',
    title: 'Wanderlust',
    tagline: 'Full-stack property rental marketplace',
    description:
      'A property rental marketplace where users list stays, browse listings and leave reviews — built on an MVC architecture and deployed on Render.',
    features: [
      'Full CRUD for listings and reviews, modelled in MongoDB with Mongoose',
      'Passport.js local auth — sign up, log in, log out, return to the page you came from',
      'Route-level authorization: only owners edit/delete listings, only authors delete reviews',
      'Joi request validation and centralized async error handling',
      'Ratings from 1–5; deleting a listing cascades to its reviews',
    ],
    stack: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Passport.js', 'Joi', 'EJS'],
    github: 'https://github.com/PiyushKumar-Dev/WanderLust',
    demo: 'https://wander-lust-ryqx.onrender.com/listings',
    featured: true,
    preview: 'wanderlust',
    label: 'Full-stack',
    badge: 'Live',
  },
  {
    id: 'gharkakhana',
    title: 'GharKaKhana',
    tagline: 'Hyperlocal home-cooked food marketplace',
    description:
      'Connects customers with nearby home cooks — a React landing experience on top of an Express + MongoDB REST API, with an admin dashboard for the team.',
    features: [
      'Separate customer and cook onboarding flows backed by REST endpoints',
      'Customer and Cook schemas in MongoDB with server-side required-field checks',
      'Weekly / monthly subscription pricing and a food-safety trust section',
      'PIN-gated admin dashboard with platform stats and filterable registration tables',
      'Floating WhatsApp support widget and toast feedback on actions',
    ],
    stack: ['React', 'Vite', 'React Router', 'Axios', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/PiyushKumar-Dev/GharKaKhana',
    featured: true,
    preview: 'gharkakhana',
    label: 'MERN',
  },
  {
    id: 'uav',
    title: 'Autonomous UAV Landing',
    tagline: 'Safe landing in GPS-denied environments',
    description:
      'A 4-member team project: a RISC-V heterogeneous SoC with a custom hardware accelerator that lets a UAV find and land on a safe site without GPS. I built the ML hazard-filtering module.',
    features: [
      'Random Forest classifier flags unsafe regions — water, grass, glass — from RGB and depth-map data',
      'Feeds safe-region candidates to the RTL back-projection and scoring pipeline',
      'Pipeline produces real-time 2-D / 3-D landing coordinates',
      'Won 2nd prize at a project exhibition',
    ],
    stack: ['Python', 'Random Forest', 'RISC-V', 'RTL / FPGA'],
    featured: true,
    preview: 'uav',
    label: 'ML + Hardware',
    badge: '2nd Prize',
  },
  {
    id: 'ground-tracker',
    title: 'Real-Time Ground Tracker',
    tagline: 'Offline vehicle tracking',
    description:
      'The ISRO tracking system: telemetry simulator → cleaner → validator → coordinate converter, plus an XYZ→TMS tile route over MBTiles and a Leaflet map polling every 10 s.',
    stack: ['Python', 'Flask', 'SQLite', 'MBTiles', 'Leaflet.js'],
    github: 'https://github.com/PiyushKumar-Dev/Real-Time-Ground-Tracker',
    preview: 'tracker',
    label: 'ISRO',
  },
  {
    id: 'auth-platform',
    title: 'Auth Platform',
    tagline: 'Modern authentication',
    description:
      'Authentication platform featuring passwordless login, WebAuthn/passkeys, TOTP, JWT refresh tokens and risk-based authentication.',
    stack: ['JavaScript', 'Node.js', 'WebAuthn', 'TOTP', 'JWT'],
    preview: 'auth',
    label: 'Security',
  },
  {
    id: 'givepost',
    title: 'GivePost',
    tagline: 'RESTful CRUD app',
    description:
      'Create, read, update and delete posts through RESTful Express routes (GET/POST/PATCH/DELETE) with method override and EJS views.',
    stack: ['Node.js', 'Express.js', 'EJS', 'REST'],
    github: 'https://github.com/PiyushKumar-Dev/GivePost',
    preview: 'givepost',
    label: 'CRUD',
  },
]

export type SkillGroup = { title: string; icon: 'code' | 'server' | 'layout' | 'database' | 'cpu' | 'shield' | 'git' | 'brain' | 'boxes'; items: string[] }

export const skills: SkillGroup[] = [
  { title: 'Languages', icon: 'code', items: ['C++', 'C', 'Python', 'JavaScript', 'SQL'] },
  { title: 'Backend & APIs', icon: 'server', items: ['Node.js', 'Express.js', 'Flask', 'REST APIs', 'API Design'] },
  { title: 'Frontend', icon: 'layout', items: ['React', 'HTML', 'CSS', 'EJS', 'Tailwind CSS'] },
  { title: 'Databases', icon: 'database', items: ['MongoDB', 'PostgreSQL', 'SQLite', 'MBTiles'] },
  { title: 'Core CS', icon: 'cpu', items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'] },
  { title: 'Testing & Security', icon: 'shield', items: ['Postman', 'API Testing', 'Automated Testing', 'Authentication', 'Authorization', 'Input Validation'] },
  { title: 'DevOps & Tools', icon: 'git', items: ['Docker', 'GitHub Actions', 'CI/CD', 'Git', 'GitHub', 'Linux', 'VS Code'] },
  { title: 'Software Engineering', icon: 'boxes', items: ['Software Design', 'System Integration', 'Debugging', 'Error Handling'] },
  { title: 'AI / ML', icon: 'brain', items: ['AI/ML fundamentals', 'Random Forest classification'] },
]

export const codingStats = [
  { value: 560, suffix: '+', label: 'LeetCode problems solved', platform: 'LeetCode', href: profile.links.leetcode },
  { value: 1714, suffix: '', label: 'Max LeetCode contest rating', platform: 'LeetCode', href: profile.links.leetcode },
  { value: 2, suffix: '★', label: 'CodeChef rating', platform: 'CodeChef', href: profile.links.codechef },
] as const

export const achievements = [
  {
    title: 'Software Engineering Intern — ISRO',
    detail: 'U R Rao Satellite Centre, Communication Systems Group · Jul – Aug 2026',
    tag: 'Experience',
  },
  {
    title: '2nd Prize — Project Exhibition',
    detail: 'Autonomous UAV Landing in GPS-Denied Environments',
    tag: 'Award',
  },
  {
    title: 'Oracle Cloud Infrastructure — AI/ML Foundations',
    detail: 'Oracle University',
    tag: 'Certification',
  },
] as const
