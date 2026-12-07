import groundTrackerImg from '../assets/projects/ground-tracker.webp'
import wanderlustImg from '../assets/projects/wanderlust.webp'
import gharkakhanaImg from '../assets/projects/gharkakhana.webp'

// Single source of truth for all site content.
// Project features are taken from each project's actual repository code.

export const profile = {
  name: 'Piyush Kumar',
  initials: 'PK',
  roles: ['Software Developer', 'Full-Stack Developer', 'Problem Solver'],
  location: 'Bengaluru, India',
  availability: 'Open to Software Engineering Opportunities',
  role: 'Software Developer',
  // One concrete sentence for the hero — no slogans.
  intro:
    'I build full-stack and real-time systems. As the sole intern on the project at ISRO, I built a vehicle tracking system that decodes live telemetry and maps it with no internet connection.',
  context: 'B.E. Electronics (VLSI Design & Technology) · Bangalore Institute of Technology · Class of 2027',
  email: 'piyushshrivastav646p@gmail.com',
  resumeUrl: './resume.pdf',
  // Contact form delivery via Web3Forms (https://web3forms.com). The access key is public-safe:
  // it can only send messages to the email address it was created for.
  web3formsKey: '39b8f2a5-e84b-464a-bee7-f3591282e4e4',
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
  bullets: [
    'Wrote the telemetry parser (timestamp, latitude, longitude, altitude from strings arriving every 10 s) plus a data generator to simulate live feeds.',
    'Added validation that rejects malformed packets (e.g. non-numeric values in numeric fields), then refined it against real data to keep the pipeline reliable on corrupted input.',
    'Built an offline map server (Flask + SQLite/MBTiles) and a Leaflet.js frontend for Bengaluru at zoom 10–19, validated end to end with real vehicles.',
  ],
  facts: [
    { k: 'Role', v: 'Sole intern' },
    { k: 'Telemetry rate', v: '1 packet / 10 s' },
    { k: 'Map zoom', v: 'Levels 10–19' },
  ],
  stack: ['Python', 'Flask', 'SQLite', 'MBTiles', 'Leaflet.js', 'JavaScript', 'OpenStreetMap'],
}

export type Project = {
  id: string
  title: string
  label: string
  problem: string
  built: string[] // what I built — max 3, every line traceable to the repo
  hardPart?: string
  stack: string[] // max 5
  github?: string
  demo?: string
  demoNote?: string
  award?: string
  // Real screenshot (src/assets/projects). Optional: a project without one renders as a text card.
  image?: string
  imageSize?: [number, number]
  imageAlt?: string
  imageNote?: string // where the screenshot came from
}

export const projects: Project[] = [
  {
    id: 'ground-tracker',
    title: 'Real-Time Ground Tracker',
    label: 'ISRO internship',
    problem:
      'Track a ground vehicle live where there is no internet connection and third-party map APIs cannot be used.',
    built: [
      'Flask telemetry pipeline: simulator → cleaner → validator → coordinate converter, served as a /telemetry JSON endpoint.',
      'Tile server that reads OpenStreetMap tiles for Bengaluru straight out of an MBTiles (SQLite) file.',
      'Leaflet map that polls every 10 s, moves the vehicle marker and draws its trail.',
    ],
    hardPart:
      'MBTiles stores tile rows in TMS order while Leaflet requests XYZ, so the tile route flips the row (y → 2^z − 1 − y). Positions arrive as degrees + decimal minutes and are converted to decimal degrees before plotting.',
    stack: ['Python', 'Flask', 'SQLite / MBTiles', 'Leaflet.js', 'JavaScript'],
    github: 'https://github.com/PiyushKumar-Dev/Real-Time-Ground-Tracker',
    image: groundTrackerImg,
    imageSize: [1000, 625],
    imageAlt: 'Ground Tracker running: offline map of east Bengaluru with the vehicle marker and a live telemetry panel',
    imageNote: 'Screenshot of the repo running locally',
  },
  {
    id: 'wanderlust',
    title: 'Wanderlust',
    label: 'Full-stack · Live',
    problem:
      'A rental marketplace where anyone can browse stays, but only the right user can change a listing or a review.',
    built: [
      'Express + MongoDB (Mongoose) app in MVC — routes, middleware, controllers, models — with full CRUD for listings and reviews.',
      'Passport.js sign-up, login and logout that returns you to the page you came from.',
      'Joi validation on every write, and one async error handler for the whole app.',
    ],
    hardPart:
      'Authorization lives in middleware, not the UI: isOwner guards listing edits and deletes, isReviewAuthor guards review deletes, and a Mongoose post-hook removes a listing’s reviews when the listing is deleted.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'Passport.js', 'Joi'],
    github: 'https://github.com/PiyushKumar-Dev/WanderLust',
    demo: 'https://wander-lust-ryqx.onrender.com/listings',
    demoNote: 'Free hosting — first load can take ~20 s',
    image: wanderlustImg,
    imageSize: [800, 290],
    imageAlt: 'Wanderlust listings page on the live Render deployment',
    imageNote: 'Screenshot of the live site',
  },
  {
    id: 'gharkakhana',
    title: 'GharKaKhana',
    label: 'MERN · MVP',
    problem: 'Connect people who want home-cooked meals with home cooks nearby, starting with signing both sides up.',
    built: [
      'React (Vite) site with separate customer and cook sign-up flows, using React Router and Axios.',
      'Express REST API with Customer and Cook schemas in MongoDB; required fields are checked on the server (400 on missing data).',
      'Admin view with sign-up counts per plan and tabbed customer / cook tables (MVP: gated by a client-side PIN).',
    ],
    stack: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/PiyushKumar-Dev/GharKaKhana',
    image: gharkakhanaImg,
    imageSize: [1200, 750],
    imageAlt: 'GharKaKhana sign-up section with the customer / cook toggle',
    imageNote: 'Screenshot of the repo running locally',
  },
  {
    id: 'uav-landing',
    title: 'Autonomous UAV Landing in GPS-Denied Environments',
    label: 'Team project · ML module',
    award: '2nd Prize, Project Exhibition',
    problem:
      'Let a UAV find and land on a safe site without relying on GPS, using a RISC-V heterogeneous SoC with a custom hardware accelerator.',
    built: [
      'My part: trained a Random Forest classifier that flags unsafe landing regions (water, grass, glass) from RGB and depth-map data.',
      'Fed the safe-region candidates to the team’s RTL back-projection and scoring pipeline, which produces real-time 2-D / 3-D landing coordinates.',
      'Team of 4: teammates built the RISC-V SoC and the hardware accelerator.',
    ],
    stack: ['Python', 'Random Forest', 'RISC-V', 'RTL / FPGA'],
  },
]

export type SkillGroup = { title: string; icon: 'code' | 'server' | 'layout' | 'database'; items: string[] }

// Only skills with evidence in a repo, the internship or competitive programming.
export const skills: SkillGroup[] = [
  { title: 'Languages', icon: 'code', items: ['C++', 'JavaScript', 'Python', 'SQL', 'C'] },
  { title: 'Backend', icon: 'server', items: ['Node.js', 'Express.js', 'Flask', 'REST APIs', 'Passport.js', 'Joi'] },
  { title: 'Frontend', icon: 'layout', items: ['React', 'HTML & CSS', 'EJS', 'Tailwind CSS', 'Leaflet.js'] },
  { title: 'Data & Tools', icon: 'database', items: ['MongoDB / Mongoose', 'PostgreSQL', 'SQLite', 'Git & GitHub', 'Postman', 'Docker'] },
]

export const csFundamentals = ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks']

// Competitive programming numbers — edit here only; the hero, terminal and stats read from this.
export const cp = { solved: 560, maxRating: 1714, codechefStars: 2 }

export const codingStats = [
  { value: cp.solved, suffix: '+', label: 'LeetCode problems solved', platform: 'LeetCode', href: profile.links.leetcode },
  { value: cp.maxRating, suffix: '', label: 'Max LeetCode contest rating', platform: 'LeetCode', href: profile.links.leetcode },
  { value: cp.codechefStars, suffix: '★', label: 'CodeChef rating', platform: 'CodeChef', href: profile.links.codechef },
] as const

export const achievements = [
  { title: '2nd Prize, Project Exhibition', detail: 'Autonomous UAV Landing in GPS-Denied Environments' },
  { title: 'Oracle Cloud Infrastructure AI/ML Foundations', detail: 'Oracle University certification' },
] as const
