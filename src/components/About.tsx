export function About() {
  return (
    <section className="section about" id="about" data-field="navy">
      <h2 className="head" data-reveal>
        The unglamorous middle
      </h2>
      <div className="about-grid">
        <picture className="shutter" data-reveal>
          <source srcSet="/assets/vaibhavee.webp" type="image/webp" />
          <img
            src="/assets/vaibhavee.jpeg"
            alt="Vaibhavee Singh"
            width="400"
            height="400"
          />
        </picture>
        <div className="about-text">
          <p className="lead" data-reveal>
            At <mark>Scopely</mark> I shipped production LLM tooling: a platform
            that judges presentations, a résumé shortlister, and internal
            assistants rebuilt around proper evals. At <mark>Blinkit</mark> I
            did platform work in quick commerce, where a minute of downtime is
            someone’s missing groceries.
          </p>
          <p className="lead" data-reveal>
            Before LLMs I did network security at <mark>CDAC</mark> and
            sentiment research at <mark>CIMFR</mark>. My B.Tech is in computer
            science, from Bennett University, 2026. I’m certified on AWS,
            Databricks generative AI and OWASP, with 14 more behind those.
          </p>
          <p className="lead" data-reveal>
            <a className="mark-link" href="#contact">
              I’m looking for AI engineering, ML research and software roles.
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
