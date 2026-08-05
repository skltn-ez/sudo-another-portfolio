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

      // current section = first one whose top is below the fold's midline
      const currentIndex = SECTION_IDS.findIndex((id) => {
        const el = document.getElementById(id)
        if (!el) return false
        const rect = el.getBoundingClientRect()
        return rect.top > 0 && rect.top < window.innerHeight / 2
      })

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
      if (key === 'k' && currentIndex <= 0) {
        scrollToSection('top')
        return
      }
      let next
      if (key === 'j') {
        next = currentIndex === -1 ? 0 : Math.min(currentIndex + 1, SECTION_IDS.length - 1)
      } else {
        next = currentIndex === -1 ? 0 : Math.max(currentIndex - 1, 0)
      }
      scrollToSection(SECTION_IDS[next])
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
}
