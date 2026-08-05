import { skills } from '../data.js'
import SectionHead from './SectionHead.jsx'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHead num="02" title="skills" />
        <p className="section-note reveal">
          no fake percentage bars — just what i actually reach for.
        </p>

        <div className="skill-groups">
          {skills.map((group, i) => (
            <div
              key={group.group}
              className="skill-group reveal"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="skill-group-name">{group.group}</div>
              <div className="skill-chips">
                {group.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
