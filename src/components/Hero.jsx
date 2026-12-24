import { profile } from '../data.js'
import { ArrowDownIcon } from './Icons.jsx'
import SocialLinks from './SocialLinks.jsx'
import Terminal from './Terminal.jsx'
import Btn from './Btn.jsx'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>
            <span className="hero-name">{profile.name}</span>
            <span className="hero-fullname">{profile.fullName}</span>
          </h1>

          <p className="hero-tagline">{profile.tagline}</p>
          <p className="hero-desc">
            Computer science student at {profile.school}, graduating in {profile.graduation}.
          </p>

          <div className="hero-actions">
            <Btn href="#projects" variant="primary">
              view projects <ArrowDownIcon />
            </Btn>
            <Btn href="#contact">contact</Btn>
          </div>

          <SocialLinks items={profile.socials} />
        </div>

        <Terminal />
      </div>
    </section>
  )
}
