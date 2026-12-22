type Role = {
  title: string
  organisation: string
  dates: string
  points: Array<string>
  stack?: string
}

const ROLES: Array<Role> = [
  {
    title: 'SDE Intern, Data Platform',
    organisation: 'Blinkit',
    dates: 'April to October 2026',
    points: [
      'Built an AI agent that debugs Airflow failures using Airflow, Commuter, Slack and Grafana MCPs. Analysts now resolve 200+ failed runs a day themselves.',
      'Turned a static capacity planner into a multi-tenant system with REST APIs, a React UI and metrics defined in YAML.',
      'Led cross-account AWS migrations of Redash and Commuter with Terraform, Atlantis and Argo CD.',
      'Automated Apache Pinot table onboarding, and added Claude Code and GitHub CLI to a JupyterHub used by 1,400+ people.',
    ],
    stack: 'Airflow, Pinot, Kafka, AWS, Terraform, Argo CD, React',
  },
  {
    title: 'AI Engineering Intern',
    organisation: 'Scopely',
    dates: 'September 2025 to March 2026',
    points: [
      'Designed and deployed 15+ reusable MCP connectors for Claude Code, Codex and the internal AI platform.',
      'Added authentication and role-based access control to an AI chat platform for 3,000+ employees.',
      'Built a presentation evaluation platform that combined slide analysis, transcription and scoring to judge 50+ hackathon teams.',
      'Designed LLM evaluation metrics in Braintrust and moved an assistant from the OpenAI Assistants API to the Responses API.',
    ],
    stack: 'MCP, OpenAI and Anthropic APIs, Braintrust, semantic search',
  },
  {
    title: 'Trainee, Cybersecurity and Networks',
    organisation: 'CDAC India',
    dates: 'June to August 2025',
    points: [
      'Worked on the Flask backend of a network auditing tool, and simulated ping floods and unauthorised access to test firewall rules and access lists.',
    ],
  },
  {
    title: 'Trainee, Social Media Research',
    organisation: 'CIMFR (CSIR)',
    dates: 'July to August 2024',
    points: ['Analysed social media data for engagement and sentiment trends.'],
  },
  {
    title: 'Research Co-Head',
    organisation: 'IEEE WiE, Bennett University',
    dates: 'September 2023 to May 2024',
    points: [
      'Ran talks and paper clubs that helped undergraduates toward their first publications.',
    ],
  },
]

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
