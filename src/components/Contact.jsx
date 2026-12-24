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

export default function Contact() {
  const { email, location, socials } = profile

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHead id="contact" />

        <div className="contact">
          <p className="contact-lead">
            I'm looking for a software engineering internship, and I'm happy to talk about
            collaborations too.
          </p>
          <p className="contact-note">Based in {location}.</p>

          {email && (
            <>
              <a className="contact-email" href={`mailto:${email}`}>
                {email}
              </a>
              <div className="contact-actions">
                <Btn href={`mailto:${email}`} variant="primary">
                  <MailIcon /> send an email
                </Btn>
                <CopyEmail email={email} />
              </div>
            </>
          )}

          <SocialLinks items={socials} />
        </div>
      </div>
    </section>
  )
}
