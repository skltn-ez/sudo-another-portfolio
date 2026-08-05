import { useState } from 'react'
import { profile } from '../data.js'
import SectionHead from './SectionHead.jsx'
import SocialLinks from './SocialLinks.jsx'
import Btn from './Btn.jsx'
import { CheckIcon, CopyIcon, MailIcon } from './Icons.jsx'

function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable — the mailto link is the fallback */
    }
  }

  return (
    <Btn onClick={copy}>
      {copied ? <CheckIcon /> : <CopyIcon />}
      {copied ? 'copied' : 'copy email'}
    </Btn>
  )
}

const PING = [
  { text: 'ping skltn.dev' },
  { text: 'PING skltn.dev (127.0.0.1): 56 bytes' },
  { text: '64 bytes from 127.0.0.1: icmp_seq=0 time=0.042 ms' },
  { text: '--- skltn.dev ping statistics ---' },
  { text: '1 packets transmitted, 1 received, 0% packet loss' },
  {
    text: 'connection: open for internships, collabs & software engineering opportunities',
    ok: true,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHead num="05" title="contact" />

        <div className="contact reveal">
          <div className="contact-ping">
            {PING.map((line, i) => (
              <div key={i} className={line.ok ? 'ping-ok' : undefined}>
                {line.text}
              </div>
            ))}
          </div>

          <div className="contact-mail-row">
            <span className="contact-prompt">$ mail</span>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>

          <p className="contact-note">
            based in {profile.location.toLowerCase()} — open to internships,
            collaborations and software engineering opportunities.
          </p>

          <div className="contact-actions">
            <Btn href={`mailto:${profile.email}`} variant="primary">
              <MailIcon /> send an email
            </Btn>
            <CopyEmail email={profile.email} />
          </div>

          <SocialLinks items={profile.socials} />
        </div>
      </div>
    </section>
  )
}
