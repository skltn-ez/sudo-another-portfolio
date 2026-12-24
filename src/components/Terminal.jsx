import { useEffect, useRef, useState } from 'react'
import { complete, runCommand } from '../commands.js'
import { prefersReducedMotion } from '../scroll.js'

const PROMPT = '~$ '

/* Played once when the terminal appears. Answers come from data.js. */
const BOOT = ['whoami', 'ls', 'cat aurora'].map((cmd) => ({ cmd, output: runCommand(cmd) }))
const BOOT_STEP = 0.35 // seconds between boot commands

export default function Terminal() {
  const [booted, setBooted] = useState(false)
  const [entries, setEntries] = useState(BOOT)
  const [value, setValue] = useState('')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef(null)
  const bodyRef = useRef(null)

  useEffect(() => {
    // don't focus the input here: it would swallow the j/k shortcuts
    const timer = setTimeout(
      () => setBooted(true),
      prefersReducedMotion() ? 0 : BOOT.length * BOOT_STEP * 1000 + 200,
    )
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // the intro stays at the top; follow the output once visitors type
    if (entries !== BOOT) bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight })
  }, [entries])

  const run = () => {
    const cmd = value.trim()
    if (!cmd) return
    if (cmd.toLowerCase() === 'clear') {
      setEntries([])
    } else {
      const output = runCommand(cmd)
      setEntries((prev) => [...prev, { cmd, output }])
    }
    setHistory((prev) => [cmd, ...prev])
    setHistoryIndex(-1)
    setValue('')
  }

  const showHistory = (index) => {
    const next = Math.max(-1, Math.min(index, history.length - 1))
    setHistoryIndex(next)
    setValue(history[next] ?? '')
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      run()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      showHistory(historyIndex + 1)
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      showHistory(historyIndex - 1)
    } else if (e.key === 'Escape') {
      // hand the keyboard back to the j/k shortcuts
      inputRef.current?.blur()
    } else if (e.key === 'Tab' && !e.shiftKey) {
      // only swallow Tab when there is something to complete
      const completed = complete(value)
      if (completed) {
        e.preventDefault()
        setValue(completed)
      }
    }
  }

  const focusInput = () => {
    // leave text selection alone
    if (window.getSelection()?.isCollapsed) inputRef.current?.focus({ preventScroll: true })
  }

  return (
    <div className="term" onClick={focusInput}>
      <div className="term-bar">
        <span className="term-title">skltn@portfolio</span>
        <span className="term-tip">try: open aurora</span>
      </div>
      <div className="term-body" ref={bodyRef}>
        <div role="log" aria-label="Terminal output">
          {entries.map((entry, i) => (
            <div
              key={i}
              className="term-entry"
              style={{ animationDelay: booted ? '0s' : `${i * BOOT_STEP}s` }}
            >
              <div>
                <span className="t-prompt">{PROMPT}</span>
                {entry.cmd}
              </div>
              {entry.output.map((line, j) => (
                <div key={j} className="t-out">
                  {line}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className={`term-input-row${booted ? '' : ' waiting'}`}>
          <span className="t-prompt" aria-hidden="true">
            {PROMPT}
          </span>
          <input
            id="terminal-input"
            ref={inputRef}
            className="term-input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="type help"
            aria-label="Terminal input"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck="false"
          />
        </div>
      </div>
    </div>
  )
}
