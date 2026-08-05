// ─────────────────────────────────────────────────────────────────
//  SITE CONTENT — edit this file to update the whole site.
//
//  TODO: replace the placeholders below with your real details:
//   - profile.email
//   - profile.socials[*].href
//   - projects[*].repo / .demo (leave empty to hide the link)
// ─────────────────────────────────────────────────────────────────

export const profile = {
  name: 'SKLTN',
  fullName: 'Mandip Gautam',
  tagline: 'I turn coursework into shipped software — and I genuinely enjoy it.',
  degree: 'B.Sc. (Hons) Computer Science',
  school: 'Herald College Kathmandu',
  studyNote: 'expected graduation 2027',
  location: 'Nepal',
  email: 'your.email@example.com', // TODO: replace with your real email
  socials: [
    { label: 'github', href: 'https://github.com/your-handle' }, // TODO: replace
    { label: 'linkedin', href: 'https://www.linkedin.com/in/your-name' }, // TODO: replace
    { label: 'x', href: 'https://x.com/your-handle' }, // TODO: replace
    { label: 'discord', href: 'https://discord.com/users/your-id' }, // TODO: replace
  ],
  currently: [
    'studying b.sc. (hons) computer science — herald college kathmandu',
    'building liquidgallery — a react native + expo gallery app',
    'learning react native · system programming · linux',
    'looking for a summer 2026 software engineering internship',
  ],
}

// Lines cycled by the typewriter effect in the hero.
export const typingPhrases = [
  'cs undergrad',
  'react · react native · python · c++',
  'linux & terminal enthusiast',
  'building liquidgallery',
]

export const skills = [
  { group: 'languages', items: ['javascript', 'typescript', 'python', 'c++', 'sql', 'bash'] },
  { group: 'frameworks', items: ['react', 'react native', 'node.js', 'express', 'tailwind css', 'expo'] },
  { group: 'databases', items: ['mysql', 'mariadb'] },
  { group: 'tools', items: ['git', 'github', 'linux', 'vs code', 'intellij idea'] },
  { group: 'currently learning', items: ['react native', 'system programming', 'linux', 'computer networks'] },
]

export const interests = [
  'software engineering',
  'react',
  'react native',
  'linux',
  'developer tools',
  'system programming',
  'computer graphics',
  'aviation',
  'flight simulation',
]

export const projects = [
  {
    featured: true,
    index: '01',
    name: 'LiquidGallery',
    status: 'in progress',
    desc: 'a gallery application built with react native and expo — focused on smooth media browsing, a clean ui, and performance.',
    focus: ['smooth media browsing', 'clean ui', 'performance', 'image/video viewer'],
    stack: ['react native', 'expo'],
    repo: '', // TODO: add repo url
    demo: '', // TODO: add demo url
  },
  {
    index: '02',
    name: 'Library Management System',
    desc: 'university team project.',
    role: 'project manager',
    why: 'my first real team project — I owned scrum, sprint planning, jira and the github workflow end to end.',
    stack: ['scrum', 'jira', 'github'],
    repo: '', // TODO: add repo url
    demo: '',
  },
  {
    index: '03',
    name: 'Movie Manager',
    desc: 'an application for organizing movie collections.',
    repo: '', // TODO: add repo url
    demo: '',
  },
  {
    index: '04',
    name: 'Student Grade Portal',
    desc: 'an academic web application.',
    repo: '', // TODO: add repo url
    demo: '',
  },
  {
    index: '05',
    name: 'Personal Portfolio',
    status: 'done',
    desc: 'this site — a terminal-inspired react portfolio built for performance, keyboard navigation and a minimal bundle.',
    why: 'the site itself is the project — no animation libraries, keyboard-first.',
    stack: ['react', 'vite'],
    repo: '', // TODO: add repo url
    demo: '',
  },
]

export const experience = [
  {
    period: 'current',
    title: 'Computer Science Student',
    place: 'Herald College Kathmandu',
    detail: 'pursuing a b.sc. (hons) in computer science, expected graduation 2027 — learning by building.',
  },
  {
    period: '',
    title: 'Project Manager',
    place: 'Library Management System · university project',
    detail: 'sprint planning, team management, github workflow, jira and scrum for a university team project.',
  },
]
