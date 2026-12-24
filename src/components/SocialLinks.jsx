import { GithubIcon, LinkedinIcon, XIcon, DiscordIcon } from './Icons.jsx'

const ICONS = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  x: XIcon,
  discord: DiscordIcon,
}

export default function SocialLinks({ items }) {
  return (
    <div className="social-links">
      {items
        .filter((s) => s.href && ICONS[s.label])
        .map((s) => {
          const Icon = ICONS[s.label]
          return (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              <Icon />
              {s.label}
            </a>
          )
        })}
    </div>
  )
}
