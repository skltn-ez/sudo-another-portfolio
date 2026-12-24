import { useEffect } from 'react'

const SECTION_IDS = ['about', 'skills', 'projects', 'experience', 'contact']

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  })
}

// Just past the .section scroll-margin-top (68px), so a section we
// scrolled to counts as current.
const CURRENT_OFFSET = 100

/** Index of the last section that has reached the nav, or -1 above the first. */
function getCurrentIndex() {
  const { scrollHeight } = document.documentElement
  // the last section may be too short to ever reach the nav
  if (window.scrollY + window.innerHeight >= scrollHeight - 2) return SECTION_IDS.length - 1

  return SECTION_IDS.findLastIndex((id) => {
    const el = document.getElementById(id)
    return el !== null && el.getBoundingClientRect().top <= CURRENT_OFFSET
  })
}

/**
 * Terminal-style keyboard navigation:
 *   j / k — move between sections (vim style)
 *   /     — focus the hero terminal input
 * Shortcuts are ignored while typing in any input/textarea.
 */
export function useKeyboardNav() {
  useEffect(() => {
    const onKeyDown = (e) => {
      const target = e.target
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return
      }

      const key = e.key.toLowerCase()
      if (!['j', 'k', '/'].includes(key)) return

      if (key === '/') {
        e.preventDefault()
        const input = document.getElementById('terminal-input')
        if (input) {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
          input.focus()
        }
        return
      }

      e.preventDefault()
      const current = getCurrentIndex()
      if (key === 'k' && current <= 0) {
        scrollToSection('top')
        return
      }
      const next = key === 'j' ? Math.min(current + 1, SECTION_IDS.length - 1) : current - 1
      scrollToSection(SECTION_IDS[next])
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
}
