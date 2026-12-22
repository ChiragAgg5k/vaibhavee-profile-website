export function Hero() {
  return (
    <header className="hero" id="top">
      <div className="clouds clouds-far" aria-hidden="true" />
      <div className="clouds" aria-hidden="true" />
      <div className="birds" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="valley" aria-hidden="true" />
      <div className="page hero-content">
        <nav className="nav" aria-label="Main">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#publications">Publications</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <h1>Vaibhavee Singh, AI engineer</h1>
        <p className="lead">
          I build AI agents, MCP integrations and the data and backend systems
          behind them. Most recently at Blinkit and Scopely.
        </p>
        <div className="actions">
          <a className="button" href="mailto:vaibhaveesingh89@gmail.com">
            Email me
          </a>
          <a
            href="https://vaibhavee.vercel.app/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Résumé
          </a>
          <a
            href="https://github.com/Vaibhavee89"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/vaibhavee-singh-1b7996252/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </header>
  )
}
