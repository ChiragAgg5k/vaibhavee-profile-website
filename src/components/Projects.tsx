import { EXTRAS, PROJECTS } from '../content/projects'

export function Projects() {
  return (
    <section className="section" id="projects">
      <h2>Projects</h2>
      <ul className="projects">
        {PROJECTS.map((project) => (
          <li key={project.name}>
            <div className="frame">
              <img {...project.image} loading="lazy" />
            </div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <p className="meta">{project.stack}</p>
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.link}: ${project.name}`}
            >
              {project.link}
            </a>
          </li>
        ))}
      </ul>
      <div className="split extras">
        <h3>Also built</h3>
        <ul>
          {EXTRAS.map((extra) => (
            <li key={extra.name}>
              {extra.href ? (
                <a href={extra.href} target="_blank" rel="noreferrer">
                  {extra.name}
                </a>
              ) : (
                <strong>{extra.name}</strong>
              )}
              , {extra.description}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
