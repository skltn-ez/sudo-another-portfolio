import { experience } from '../data.js'
import SectionHead from './SectionHead.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead id="experience" />

        <ol className="timeline">
          {experience.map((item) => (
            <li key={item.title}>
              <h3>
                {item.title}
                {item.period && <span className="timeline-period">{item.period}</span>}
              </h3>
              <p className="timeline-place">{item.place}</p>
              <p>{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
