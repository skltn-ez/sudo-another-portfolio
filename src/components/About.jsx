import { profile, interests } from '../data.js'
import SectionHead from './SectionHead.jsx'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead id="about" />

        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm <strong>{profile.fullName}</strong>, a computer science student from{' '}
              {profile.location}. Most of what I know comes from building things, not from lectures.
            </p>
            <p>
              Lately that means Android apps in Flutter and Kotlin, and web apps in React and
              TypeScript. I like clean interfaces, software that feels fast, and tools that keep
              your data on your own device.
            </p>
            <p>Away from apps I'm into {interests.join(', ')}.</p>
          </div>

          <div className="currently">
            <h3>right now</h3>
            <ul>
              {profile.currently.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
