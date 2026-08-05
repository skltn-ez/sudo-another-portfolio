import { profile, typingPhrases } from '../data.js'
import { useTypewriter } from '../hooks/useTypewriter.js'
import { ArrowDownIcon, ExternalIcon } from './Icons.jsx'
import SocialLinks from './SocialLinks.jsx'
import Terminal from './Terminal.jsx'
import Btn from './Btn.jsx'

export default function Hero() {
  const typed = useTypewriter(typingPhrases)

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow reveal">$ whoami</p>

          <h1 className="hero-name reveal" style={{ transitionDelay: '80ms' }}>
            {profile.name}
          </h1>

          <div className="hero-typed reveal" style={{ transitionDelay: '160ms' }}>
            <span className="typed-prefix">&gt;</span>{' '}
            <span className="typed-text">{typed}</span>
            <span className="caret" />
          </div>

          <p className="hero-desc reveal" style={{ transitionDelay: '240ms' }}>
            {profile.tagline} Currently studying{' '}
            <strong>{profile.degree}</strong> ({profile.studyNote}) at{' '}
            <strong>{profile.school}</strong> — turning coursework into things
            people actually use.
          </p>

          <div className="hero-actions reveal" style={{ transitionDelay: '320ms' }}>
            <Btn href="#projects" variant="primary">
              view projects <ArrowDownIcon />
            </Btn>
            <Btn href="#contact">
              contact <ExternalIcon />
            </Btn>
          </div>

          <div className="reveal" style={{ transitionDelay: '400ms' }}>
            <SocialLinks items={profile.socials} />
          </div>
        </div>

        <div className="reveal" style={{ transitionDelay: '260ms' }}>
          <Terminal />
        </div>
      </div>
    </section>
  )
}
