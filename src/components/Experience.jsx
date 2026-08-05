import { experience } from '../data.js'
import SectionHead from './SectionHead.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead num="04" title="experience" />
        <p className="section-note reveal">the (short) journey so far.</p>

        <div className="timeline">
          {experience.map((item, i) => (
            <div
              key={`${item.period}-${item.title}`}
              className="timeline-item reveal"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <span className="timeline-dot" />
              <div className="timeline-body">
                {item.period && <span className="timeline-period">[{item.period}]</span>}
                <h3>{item.title}</h3>
                <span className="timeline-place">@{item.place}</span>
                <p>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
