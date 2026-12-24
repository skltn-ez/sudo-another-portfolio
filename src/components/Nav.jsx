import { useEffect, useState } from 'react'
import { profile, sections } from '../data.js'
import { useScrollSpy } from '../hooks/useScrollSpy.js'

export default function Nav() {
  const active = useScrollSpy(sections)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#top" className="nav-logo" onClick={() => setOpen(false)}>
          ~/skltn<span className="nav-caret" />
        </a>

        <nav className="nav-links" aria-label="Primary">
          {sections.map((id, i) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'active' : undefined}
              aria-current={active === id ? 'true' : undefined}
            >
              <span className="nav-idx" aria-hidden="true">
                {i + 1}
              </span>{' '}
              {id}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <span className="nav-status">
            <span className="status-dot" />
            {profile.availability}
          </span>
          <button
            type="button"
            className="nav-burger"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="burger-bar" />
            <span className="burger-bar" />
          </button>
        </div>
      </div>

      <nav id="mobile-menu" className={`nav-mobile ${open ? 'open' : ''}`} aria-label="Mobile">
        {sections.map((id, i) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? 'active' : undefined}
              aria-current={active === id ? 'true' : undefined}
            onClick={() => setOpen(false)}
          >
            <span className="nav-idx" aria-hidden="true">
                {i + 1}
              </span>{' '}
              {id}
          </a>
        ))}
      </nav>
    </header>
  )
}
