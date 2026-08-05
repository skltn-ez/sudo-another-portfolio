import { useEffect, useState } from 'react'

const REDUCED_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Types out the given phrases in a loop, deleting and retyping.
 * Returns the current visible text. Under prefers-reduced-motion
 * the first phrase is shown in full, with no typing.
 */
export function useTypewriter(
  phrases,
  { typeSpeed = 55, deleteSpeed = 28, pause = 1900 } = {},
) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(REDUCED_MOTION ? phrases[0] ?? '' : '')
  const [deleting, setDeleting] = useState(false)

  // `deleting` is a real dependency: the pause→delete transition relies on it
  // re-triggering this effect. The rule flags it as unnecessary (false positive).
  useEffect(() => {
    if (REDUCED_MOTION) return undefined

    const current = phrases[index % phrases.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => (i + 1) % phrases.length)
    } else {
      timeout = setTimeout(() => {
        setText(current.slice(0, text.length + (deleting ? -1 : 1)))
      }, deleting ? deleteSpeed : typeSpeed)
    }

    return () => clearTimeout(timeout)
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [text, deleting, index, phrases, typeSpeed, deleteSpeed, pause])

  return text
}
