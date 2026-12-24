import { earlier, featured, interests, profile, projects, sections, skills } from './data.js'
import { scrollToSection } from './scroll.js'

const allProjects = [...featured, ...projects]
const slugs = allProjects.map((p) => p.slug)

const findProject = (slug) => allProjects.find((p) => p.slug === slug.replace(/\/$/, ''))

function requireProject(command, slug, action) {
  if (!slug) return [`usage: ${command} <project>, for example: ${command} ${slugs[0]}`]
  const project = findProject(slug)
  return project ? action(project) : [`${command}: ${slug}: no such project. type 'ls' to see them`]
}

/** Each command takes its argument and returns the lines to print. */
const COMMANDS = {
  help: () => [
    'ls               list projects',
    'cat <project>    read about one',
    'open <project>   open it on github',
    'cd <section>     jump down the page',
    'whoami, education, skills, interests, socials, date, clear',
  ],
  whoami: () => [`${profile.fullName}, also known as ${profile.name.toLowerCase()}`, profile.tagline],
  ls: () => [slugs.map((s) => `${s}/`).join('  ')],
  cat: (slug) =>
    requireProject('cat', slug, (p) => [p.name, p.desc, `built with ${p.stack.join(', ')}`]),
  open: (slug) =>
    requireProject('open', slug, (p) => {
      window.open(p.repo, '_blank', 'noopener')
      return [`opening ${p.repo}`]
    }),
  cd: (section) => {
    const id = section.replace(/\/$/, '')
    if (id === '' || id === '~' || id === '..') {
      scrollToSection('top')
      return []
    }
    if (!sections.includes(id)) return [`cd: ${section}: no such section. try ${sections.join(', ')}`]
    scrollToSection(id)
    return []
  },
  education: () => [`${profile.degree}, ${profile.school}`, `graduating ${profile.graduation}`],
  skills: () => skills.map((s) => `${s.group}: ${s.items.join(', ')}`),
  interests: () => [interests.join(', ')],
  socials: () => profile.socials.filter((s) => s.href).map((s) => `${s.label}: ${s.href}`),
  projects: () => [...allProjects, ...earlier].map((p) => p.name),
  date: () => [new Date().toString()],
  sudo: () => ['permission denied: nice try.'],
}

export function runCommand(raw) {
  const [name, ...args] = raw.trim().toLowerCase().split(/\s+/)
  return Object.hasOwn(COMMANDS, name)
    ? COMMANDS[name](args.join(' '))
    : [`command not found: ${name}. type 'help'`]
}

/** Tab completion. Returns the completed input, or null if nothing fits. */
export function complete(value) {
  const match = value.toLowerCase().match(/^(\S+)(\s+)?(\S*)$/)
  if (!match) return null
  const [, name, space, partial] = match

  if (!space) {
    const hits = [...Object.keys(COMMANDS), 'clear'].filter((c) => c.startsWith(name))
    return hits.length === 1 && hits[0] !== name ? hits[0] : null
  }

  const options = name === 'cd' ? sections : ['cat', 'open'].includes(name) ? slugs : []
  const hits = options.filter((o) => o.startsWith(partial))
  return partial && hits.length === 1 && hits[0] !== partial ? `${name} ${hits[0]}` : null
}
