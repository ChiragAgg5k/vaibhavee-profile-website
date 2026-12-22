export function About() {
  return (
    <section className="section split" id="about">
      <div className="about-side">
        <h2>About</h2>
        <img
          src="/assets/portrait.webp"
          alt="Vaibhavee Singh"
          width="641"
          height="700"
          loading="lazy"
        />
      </div>
      <div className="prose">
        <p>
          I like the work between a demo that runs and a system that holds up in
          production: evals, access control, observability and migrations. I
          started in network security and research before moving to LLMs. I’m
          now looking for AI engineering, ML research and software roles, remote
          in India.
        </p>
        <p>
          I graduated from Bennett University in 2026 with a B.Tech in computer
          science (CGPA 8.37/10). I’m an{' '}
          <a
            href="https://www.credly.com/badges/8ebcbe71-30e8-4961-9c8b-4ad852f0aed5"
            target="_blank"
            rel="noreferrer"
          >
            AWS Certified Cloud Practitioner
          </a>{' '}
          and hold Databricks’ generative AI accreditation and Anthropic’s{' '}
          <a
            href="https://verify.skilljar.com/c/496tejddqtuh"
            target="_blank"
            rel="noreferrer"
          >
            AI Fluency certificate
          </a>
          .
        </p>
        <dl className="tools">
          <div>
            <dt>Languages</dt>
            <dd>Python, TypeScript, JavaScript, Go, C++, SQL</dd>
          </div>
          <div>
            <dt>AI</dt>
            <dd>
              Agents, MCP, LLM evaluation, semantic search, Braintrust, OpenAI
              and Anthropic APIs, LangChain, LlamaIndex
            </dd>
          </div>
          <div>
            <dt>Data and backend</dt>
            <dd>
              Airflow, Apache Pinot, Kafka, Redis, FastAPI, Flask, Node, React,
              Next.js
            </dd>
          </div>
          <div>
            <dt>Infrastructure</dt>
            <dd>
              AWS, Docker, Kubernetes, Terraform, Atlantis, Argo CD, Grafana
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
