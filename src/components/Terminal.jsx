import { useEffect, useRef, useState } from 'react'

/* Boot sequence — played once when the terminal appears. */
const BOOT = [
  { type: 'cmd', text: 'whoami' },
  { type: 'out', text: 'mandip gautam — aka skltn · cs undergrad' },
  { type: 'cmd', text: 'ls ~/projects' },
  { type: 'out', text: 'liquidgallery/  library-mgmt/  movie-manager/  grade-portal/  portfolio/' },
  { type: 'cmd', text: 'cat ~/now.txt' },
  { type: 'out', text: 'studying → b.sc. (hons) computer science · herald college kathmandu' },
  { type: 'out', text: 'building → liquidgallery · react native + expo' },
  { type: 'out', text: 'learning → react native · system programming · linux' },
  { type: 'cmd', text: 'git status' },
  { type: 'ok', text: 'on branch main — nothing to commit, working tree clean' },
]

const COMMANDS = {
  help: ['available: whoami · education · skills · projects · about · interests · socials · ls · date · clear · sudo'],
  whoami: ['mandip gautam — aka skltn · cs undergrad'],
  education: ['b.sc. (hons) computer science — herald college kathmandu · expected 2027'],
  skills: ['js/ts · react · react native · node · python · c++ · sql · bash'],
  projects: ['liquidgallery · library management system · movie manager · grade portal — details in §projects'],
  about: ['cs undergrad who learns by building. clean ui, performance, developer tools.'],
  interests: ['software engineering · react · react native · linux · developer tools · system programming · computer graphics · aviation · flight simulation'],
  socials: ['github · linkedin · x · discord — links live in the nav & contact section'],
  ls: ['liquidgallery/  library-mgmt/  movie-manager/  grade-portal/  portfolio/'],
  date: [new Date().toUTCString()],
  sudo: ['permission denied: nice try.'],
}

const PROMPT = 'skltn@portfolio:~$ '

export default function Terminal() {
  const [booted, setBooted] = useState(false)
  const [commands, setCommands] = useState([]) // { cmd, output: string[] }
  const [value, setValue] = useState('')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef(null)
  const bodyRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(
      () => {
        setBooted(true)
        // preventScroll: never yank the page down to the terminal on mobile
        inputRef.current?.focus({ preventScroll: true })
      },
      reduced ? 300 : BOOT.length * 200 + 450,
    )
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight })
  }, [commands, booted])

  const run = (raw) => {
    const trimmed = raw.trim()
    const cmd = trimmed.toLowerCase()
    if (!trimmed) return

    if (cmd === 'clear') {
      setCommands([])
      setValue('')
      setHistoryIndex(-1)
      return
    }

    const output = COMMANDS[cmd] ?? [`command not found: ${trimmed} — type 'help'`]
    setCommands((prev) => [...prev, { cmd: trimmed, output }])
    setHistory((prev) => [trimmed, ...prev])
    setHistoryIndex(-1)
    setValue('')
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      run(value)
      return
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = Math.min(historyIndex + 1, history.length - 1)
      if (history[next] !== undefined) {
        setHistoryIndex(next)
        setValue(history[next])
      }
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = historyIndex - 1
      if (next >= 0) {
        setHistoryIndex(next)
        setValue(history[next])
      } else {
        setHistoryIndex(-1)
        setValue('')
      }
    }
  }

  return (
    <div className="term" onClick={() => inputRef.current?.focus()}>
      <div className="term-bar">
        <span className="term-dot" />
        <span className="term-dot mid" />
        <span className="term-dot" />
        <span className="term-title">skltn@portfolio: ~ — zsh</span>
      </div>
      <div className="term-body" ref={bodyRef}>
        {BOOT.map((line, i) => (
          <div key={i} className="term-line" style={{ animationDelay: `${0.15 + i * 0.2}s` }}>
            {line.type === 'cmd' && (
              <>
                <span className="t-prompt">{PROMPT}</span>
                <span className="t-cmd">{line.text}</span>
              </>
            )}
            {line.type === 'out' && <span className="t-out">{line.text}</span>}
            {line.type === 'ok' && <span className="t-ok">{line.text}</span>}
          </div>
        ))}

        {commands.map((entry, i) => (
          <div key={`c${i}`} className="term-line" style={{ animationDelay: '0s' }}>
            <span className="t-prompt">{PROMPT}</span>
            <span className="t-cmd">{entry.cmd}</span>
            {entry.output.map((line, j) => (
              <div key={j} className="t-out">
                {line}
              </div>
            ))}
          </div>
        ))}

        {booted && (
          <div className="term-input-row">
            <span className="t-prompt">{PROMPT}</span>
            <input
              id="terminal-input"
              ref={inputRef}
              className="term-input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Terminal input"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
            />
          </div>
        )}
      </div>
    </div>
  )
}
