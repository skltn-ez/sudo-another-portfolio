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
      {items.map((s) => {
        const Icon = ICONS[s.label]
        return Icon ? (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
            <Icon />
          </a>
        ) : null
      })}
    </div>
  )
}
