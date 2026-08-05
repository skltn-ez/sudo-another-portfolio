import { profile, interests } from '../data.js'
import SectionHead from './SectionHead.jsx'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead num="01" title="about" />

        <div className="about-grid">
          <div className="about-text reveal">
            <p>
              I'm <strong>{profile.fullName}</strong> — a Computer Science
              student at <strong>{profile.school}</strong>, working toward my{' '}
              <strong>{profile.degree}</strong> ({profile.studyNote}).
            </p>
            <p>
              I learn by building — most of what I know comes from shipping
              projects, not lectures. I enjoy clean UI, performance and
              developer tools, and I spend most of my time in React, React
              Native, C++, Python and Linux.
            </p>

            <div className="interests">
              <div className="interests-title">interests</div>
              <div className="skill-chips">
                {interests.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="about-side reveal" style={{ transitionDelay: '120ms' }}>
            <div className="currently">
              <div className="currently-title">currently</div>
              <ul>
                {profile.currently.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
