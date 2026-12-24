import { useEffect } from 'react'
import { sections } from '../data.js'
import { scrollToSection } from '../scroll.js'

// Just past the .section scroll-margin-top (68px), so a section we
// scrolled to counts as current.
const CURRENT_OFFSET = 100

/** Index of the last section that has reached the nav, or -1 above the first. */
function getCurrentIndex() {
  const { scrollHeight } = document.documentElement
  // the last section may be too short to ever reach the nav
  if (window.scrollY + window.innerHeight >= scrollHeight - 2) return sections.length - 1

  return sections.findLastIndex((id) => {
    const el = document.getElementById(id)
    return el !== null && el.getBoundingClientRect().top <= CURRENT_OFFSET
  })
}

/**
 * Terminal-style keyboard navigation:
 *   j / k — next / previous section (vim style)
 *   1–5   — jump to a section by its number in the nav
 *   /     — focus the hero terminal
 * Ignored while typing, and when a modifier is held so browser
 * shortcuts such as ctrl+1 keep working.
 */
export function useKeyboardNav() {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (e.target instanceof Element && e.target.closest('input, textarea, [contenteditable]')) return

      const key = e.key.toLowerCase()

      if (key === '/') {
        const input = document.getElementById('terminal-input')
        if (!input) return
        e.preventDefault()
        scrollToSection('top')
        input.focus({ preventScroll: true })
      } else if (key === 'j') {
        scrollToSection(sections[Math.min(getCurrentIndex() + 1, sections.length - 1)])
      } else if (key === 'k') {
        scrollToSection(sections[getCurrentIndex() - 1] ?? 'top')
      } else if (/^[1-9]$/.test(key) && sections[key - 1]) {
        scrollToSection(sections[key - 1])
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
}
