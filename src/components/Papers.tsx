export function Papers() {
  return (
    <section className="section" id="papers" data-field="navy">
      <h2 className="head" data-reveal>
        Papers
      </h2>
      <article className="paper">
        <h3 className="paper-title" data-reveal>
          NETRA
        </h3>
        <div className="stack">
          <p className="lead" data-reveal>
            An AI-Powered Cybercrime Reporting and Analysis System
          </p>
          <p data-reveal>
            An ensemble that sorts cybercrime complaints into fraud, phishing,
            identity theft and ransomware, tested on real complaint data. The
            paper spends its time on where the model is still wrong, because
            that’s where the interesting work is.
          </p>
          <p data-reveal>
            <a
              className="button"
              href="https://ieeexplore.ieee.org/abstract/document/11413391"
              target="_blank"
              rel="noreferrer"
            >
              Read it on IEEE Xplore
            </a>
          </p>
          <p data-reveal>
            Singh, Aggarwal and Nigam. Peer reviewed, IEEE, March 2026.
          </p>
        </div>
      </article>
      <article className="paper paper-flipped">
        <h3 className="paper-title" data-reveal>
          DDoS
        </h3>
        <div className="stack">
          <p className="lead" data-reveal>
            Threat Intelligence and Prediction for DDoS Attacks in Cloud
            Computing
          </p>
          <p data-reveal>
            A co-authored chapter on folding modern threat-intelligence feeds
            into DDoS prediction for cloud workloads.
          </p>
          <p data-reveal>Book chapter. CRC Press, March 2025.</p>
        </div>
      </article>
    </section>
  )
}
