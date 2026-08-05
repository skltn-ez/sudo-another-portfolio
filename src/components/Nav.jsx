import { useState } from 'react'
import { useScrollSpy } from '../hooks/useScrollSpy.js'

const LINKS = [
  { id: 'about', label: 'about', idx: '01' },
  { id: 'skills', label: 'skills', idx: '02' },
  { id: 'projects', label: 'projects', idx: '03' },
  { id: 'experience', label: 'experience', idx: '04' },
  { id: 'contact', label: 'contact', idx: '05' },
]

const SECTION_IDS = LINKS.map((l) => l.id)

export default function Nav() {
  const active = useScrollSpy(SECTION_IDS)
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#top" className="nav-logo" onClick={() => setOpen(false)}>
          ~/skltn<span className="nav-caret" />
        </a>

        <nav className="nav-links" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? 'active' : undefined}
            >
              <span className="nav-idx">{l.idx}.</span> {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <span className="nav-status" title="Open to internships & collaborations">
            <span className="status-dot" />
            open to internships
          </span>
          <button
            type="button"
            className="nav-burger"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="burger-bar" />
            <span className="burger-bar" />
          </button>
        </div>
      </div>

      <nav className={`nav-mobile ${open ? 'open' : ''}`} aria-label="Mobile">
        {LINKS.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            className={active === l.id ? 'active' : undefined}
            onClick={() => setOpen(false)}
          >
            <span className="nav-idx">{l.idx}.</span> {l.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
