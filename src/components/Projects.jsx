import { projects } from '../data.js'
import SectionHead from './SectionHead.jsx'
import { ExternalIcon } from './Icons.jsx'

function ProjectTags({ stack }) {
  if (!stack?.length) return null
  return (
    <div className="project-tags">
      {stack.map((t) => (
        <span key={t} className="tag">
          {t}
        </span>
      ))}
    </div>
  )
}

function ProjectLinks({ repo, demo }) {
  if (!repo && !demo) return null
  return (
    <div className="project-links">
      {repo && (
        <a href={repo} target="_blank" rel="noreferrer">
          repo <ExternalIcon />
        </a>
      )}
      {demo && (
        <a href={demo} target="_blank" rel="noreferrer">
          demo <ExternalIcon />
        </a>
      )}
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead num="03" title="projects" />
        <p className="section-note reveal">
          a mix of finished work and things still on the bench.
        </p>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <article
              key={p.name}
              className={`project reveal${p.featured ? ' featured' : ''}`}
              style={{ transitionDelay: `${(i % 2) * 90}ms` }}
            >
              <div className="project-top">
                <span className="project-index">{p.index}/</span>
                {p.status && (
                  <span className={`project-status ${p.status === 'done' ? 'done' : 'wip'}`}>
                    {p.status}
                  </span>
                )}
              </div>

              <h3 className="project-name">{p.name}</h3>

              {p.role && <div className="project-role">role: {p.role}</div>}
              {p.desc && <p className="project-desc">{p.desc}</p>}

              {p.focus && (
                <div className="project-facts">
                  {p.focus.map((f) => (
                    <div key={f} className="project-fact">
                      <p>{f}</p>
                    </div>
                  ))}
                </div>
              )}

              {p.why && (
                <p className="project-why">
                  <span className="why-label">why › </span>
                  {p.why}
                </p>
              )}

              <ProjectTags stack={p.stack} />
              <ProjectLinks repo={p.repo} demo={p.demo} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
