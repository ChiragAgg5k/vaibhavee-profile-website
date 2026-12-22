import { PAPERS } from '../content/papers'

export function Papers() {
  return (
    <section className="section split" id="publications">
      <h2>Publications</h2>
      <div className="entries">
        {PAPERS.map((paper) => (
          <article key={paper.title}>
            <h3>
              {paper.href ? (
                <a href={paper.href} target="_blank" rel="noreferrer">
                  {paper.title}
                </a>
              ) : (
                paper.title
              )}
            </h3>
            <p className="meta">{paper.source}</p>
            {paper.summary ? <p>{paper.summary}</p> : null}
          </article>
        ))}
      </div>
    </section>
  )
}
