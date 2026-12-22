import { ROLES } from '../content/roles'

export function Experience() {
  return (
    <section className="section split" id="experience">
      <h2>Experience</h2>
      <div className="entries">
        {ROLES.map((role) => (
          <article key={role.organisation}>
            <h3>
              {role.title}, {role.organisation}
            </h3>
            <p className="meta">{role.dates}</p>
            {role.points.length > 1 ? (
              <ul className="points">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            ) : (
              <p>{role.points[0]}</p>
            )}
            {role.stack ? <p className="meta">{role.stack}</p> : null}
          </article>
        ))}
      </div>
    </section>
  )
}
