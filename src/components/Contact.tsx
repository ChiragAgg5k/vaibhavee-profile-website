import { Link } from '@tanstack/react-router'

export function Contact() {
  return (
    <footer className="section split" id="contact">
      <h2>Contact</h2>
      <div className="prose">
        <p className="lead">
          If you’re working on LLM infrastructure, evaluation or reliability,
          I’d like to hear from you.
        </p>
        <div className="actions">
          <a className="button" href="mailto:vaibhaveesingh89@gmail.com">
            vaibhaveesingh89@gmail.com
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
          <a
            href="https://x.com/VaibhaveeSingh3"
            target="_blank"
            rel="noreferrer"
          >
            X
          </a>
        </div>
        <p className="credit">
          Landscape: Patratu Valley, Jharkhand. Pixel rendering of a{' '}
          <a
            href="https://commons.wikimedia.org/w/index.php?curid=181160740"
            target="_blank"
            rel="noreferrer"
          >
            photo by Kingshuk Mondal
          </a>
          ,{' '}
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            target="_blank"
            rel="noreferrer"
          >
            CC BY 4.0
          </a>
          . <Link to="/privacy">Privacy</Link>
        </p>
      </div>
    </footer>
  )
}
