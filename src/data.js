// ─────────────────────────────────────────────────────────────────
//  SITE CONTENT — edit this file to update the whole site,
//  including what the hero terminal answers.
//
//  Anything left as '' is hidden, so nothing half-finished shows up.
//  TODO: add your email and the social links you want to show.
// ─────────────────────────────────────────────────────────────────
import auroraImage from './assets/aurora.webp'
import semesterImage from './assets/semesteros.webp'

export const sections = ['projects', 'about', 'skills', 'experience', 'contact']

export const profile = {
  name: 'SKLTN',
  fullName: 'Mandip Gautam',
  tagline: 'I build Android and web apps, mostly to fix things that bother me in my own day.',
  degree: 'B.Sc. (Hons) Computer Science',
  school: 'Herald College Kathmandu',
  graduation: '2027',
  location: 'Nepal',
  availability: 'open to internships',
  email: '',
  socials: [
    { label: 'github', href: 'https://github.com/skltn-ez' },
    { label: 'linkedin', href: '' },
    { label: 'x', href: '' },
    { label: 'discord', href: '' },
  ],
  currently: [
    'studying computer science at herald college kathmandu',
    'building aurora, a personal assistant for android',
    'learning system programming and computer networks',
    'looking for a software engineering internship',
  ],
}

export const skills = [
  { group: 'languages', items: ['javascript', 'typescript', 'python', 'kotlin', 'dart', 'c++', 'sql', 'bash'] },
  {
    group: 'mobile',
    items: ['flutter', 'jetpack compose', 'react native', 'expo'],
  },
  { group: 'web', items: ['react', 'node.js', 'express', 'tailwind css', 'fastapi'] },
  { group: 'databases', items: ['sqlite', 'mysql', 'mariadb'] },
  { group: 'tools', items: ['git', 'github', 'linux', 'vs code', 'intellij idea'] },
  { group: 'learning', items: ['system programming', 'computer networks'] },
]

export const interests = [
  'developer tools',
  'system programming',
  'computer graphics',
  'linux',
  'aviation',
  'flight simulation',
]

// Shown large, with a screenshot.
// `slug` is what you type in the terminal: `open aurora`.
export const featured = [
  {
    slug: 'aurora',
    name: 'Aurora',
    desc: 'A personal assistant for Android. Type or say “spent 450 on lunch” and it files the expense. The same goes for tasks, reminders, meals and habits.',
    points: [
      'Works without an account or an AI key',
      'Everything stays on the phone and can be exported',
      'Scans barcodes, and reads receipts and meals from a photo with your own AI key',
    ],
    stack: ['flutter', 'dart', 'sqlite'],
    image: auroraImage,
    imageSize: [1800, 990],
    alt: 'Aurora on two phones. In a chat, “remind me to call mom tomorrow at 6 pm” has become a reminder. Beside it is the Today screen in dark mode.',
    repo: 'https://github.com/skltn-ez/aurora',
    demo: 'https://github.com/skltn-ez/aurora/releases/latest',
    demoLabel: 'download',
  },
  {
    slug: 'semesteros',
    name: 'SemesterOS',
    desc: 'A semester planner for students. Upload your course documents, check what it found, and your deadlines and class times fill in the calendar.',
    points: [
      'Reads PDFs, spreadsheets and photos',
      'Falls back to a built-in parser when there is no AI key',
      'Calendar, assignments and a pomodoro timer in one place',
    ],
    stack: ['react', 'typescript', 'tailwind css', 'firebase'],
    image: semesterImage,
    imageSize: [1440, 900],
    alt: 'The SemesterOS dashboard with demo data: assignments done, hours studied and a weekly summary.',
    repo: 'https://github.com/skltn-ez/SemesterOS',
    demo: '',
  },
]

// Shown as a directory listing below the featured projects.
export const projects = [
  {
    slug: 'flowbar',
    name: 'Flowbar',
    desc: 'Live download and upload speed in the Android status bar. No internet permission and no third-party runtime libraries.',
    stack: ['kotlin'],
    repo: 'https://github.com/skltn-ez/flowbar',
  },
  {
    slug: 'loupe',
    name: 'Loupe',
    desc: 'An Android gallery where videos zoom exactly like photos, even while they play.',
    stack: ['kotlin', 'jetpack compose'],
    repo: 'https://github.com/skltn-ez/Loupe',
  },
  {
    slug: 'orbit',
    name: 'Orbit',
    desc: 'A day tracker for habits, food, money and plans, where every part of life has its own colour.',
    stack: ['flutter', 'dart'],
    repo: 'https://github.com/skltn-ez/orbit',
  },
  {
    slug: 'prompter',
    name: 'Prompt Enhancer',
    desc: 'A Chrome extension that turns a rough prompt into a clearer one, right inside ChatGPT and Claude.',
    stack: ['typescript'],
    repo: 'https://github.com/skltn-ez/Prompter',
  },
  {
    slug: 'aviation-risk',
    name: 'Aviation Risk',
    desc: 'Pulls structured incident data out of NTSB accident reports and serves it through an API. A university feasibility study.',
    stack: ['python', 'fastapi'],
    repo: 'https://github.com/skltn-ez/aviation-risk-poc',
  },
  {
    slug: 'portfolio',
    name: 'This site',
    desc: 'Keyboard-first, with a working terminal and no animation library.',
    stack: ['react', 'vite'],
    repo: 'https://github.com/skltn-ez/sudo-another-portfolio',
  },
]

// Projects without a public repo.
export const earlier = [
  { name: 'LiquidGallery', desc: 'a gallery app in react native and expo' },
  { name: 'Library Management System', desc: 'a university team project I managed' },
  { name: 'Movie Manager', desc: 'an app for organizing a movie collection' },
  { name: 'Student Grade Portal', desc: 'an academic web app' },
]

export const experience = [
  {
    period: 'now',
    title: 'Computer Science Student',
    place: 'Herald College Kathmandu',
    detail: 'B.Sc. (Hons) in Computer Science, graduating in 2027.',
  },
  {
    period: '',
    title: 'Project Manager',
    place: 'Library Management System, university team project',
    detail: 'My first real team project. I ran scrum, sprint planning, Jira and the GitHub workflow from start to finish.',
  },
]
