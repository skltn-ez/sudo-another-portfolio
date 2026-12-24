import { earlier, featured, projects } from '../data.js'
import SectionHead from './SectionHead.jsx'
import { ExternalIcon } from './Icons.jsx'

function Featured({ project: p }) {
  const [width, height] = p.imageSize
  return (
    <article className="featured">
      <img src={p.image} width={width} height={height} alt={p.alt} loading="lazy" />
      <div className="featured-body">
        <div>
          <h3>{p.name}</h3>
          <p className="featured-desc">{p.desc}</p>
          <div className="project-links">
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noreferrer" aria-label={`${p.demoLabel ?? 'demo'} ${p.name}`}>
                {p.demoLabel ?? 'demo'} <ExternalIcon />
              </a>
            )}
            <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.name} source code`}>
              source code <ExternalIcon />
            </a>
          </div>
        </div>
        <div>
          <ul className="featured-points">
            {p.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p className="stack">{p.stack.join(', ')}</p>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead id="projects" />

        {featured.map((p) => (
          <Featured key={p.slug} project={p} />
        ))}

        <ul className="listing">
          {projects.map((p) => (
            <li key={p.slug}>
              <h3>
                <a href={p.repo} target="_blank" rel="noreferrer">
                  {p.name}
                </a>
              </h3>
              <p>{p.desc}</p>
              <p className="stack">{p.stack.join(', ')}</p>
            </li>
          ))}
        </ul>

        <div className="earlier">
          <h3>also built</h3>
          <ul>
            {earlier.map((p) => (
              <li key={p.name}>
                <strong>{p.name}</strong>, {p.desc}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
