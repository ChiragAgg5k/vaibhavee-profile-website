export function Papers() {
  return (
    <section className="section split" id="publications">
      <h2>Publications</h2>
      <div className="entries">
        <article>
          <h3>
            <a
              href="https://ieeexplore.ieee.org/abstract/document/11413391"
              target="_blank"
              rel="noreferrer"
            >
              NETRA: cybercrime reporting and analysis
            </a>
          </h3>
          <p className="meta">
            Singh, Aggarwal and Nigam. Peer reviewed, IEEE, March 2026
          </p>
          <p>
            An ML and deep learning ensemble that classifies cybercrime
            complaints into fraud, phishing, identity theft and ransomware,
            evaluated on real complaint data with a focus on where the model is
            still wrong.
          </p>
        </article>
        <article>
          <h3>Identifying spam accounts on Instagram</h3>
          <p className="meta">Conference paper, IEEE IC3SE 2024</p>
        </article>
        <article>
          <h3>Predicting DDoS attacks in the cloud</h3>
          <p className="meta">
            Co-authored book chapter, “Threat Intelligence and Prediction for
            DDoS Attacks in Cloud Computing”, CRC Press, March 2025
          </p>
          <p>
            How modern threat-intelligence feeds can be folded into DDoS
            prediction pipelines for cloud workloads.
          </p>
        </article>
      </div>
    </section>
  )
}
