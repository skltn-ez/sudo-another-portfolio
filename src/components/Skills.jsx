import { skills } from '../data.js'
import SectionHead from './SectionHead.jsx'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHead id="skills" note="No percentage bars, just what I actually reach for." />

        <dl className="skills">
          {skills.map((s) => (
            <div key={s.group}>
              <dt>{s.group}</dt>
              <dd>{s.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
