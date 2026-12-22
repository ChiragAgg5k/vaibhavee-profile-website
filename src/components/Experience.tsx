type Role = {
  organisation: string
  title: string
  place?: string
  dates: string
  detail: string
  stack?: string
}

const ROLES: Array<Role> = [
  {
    organisation: 'Blinkit',
    title: 'SDE Intern',
    place: 'Gurugram',
    dates: 'From April 2026',
    detail:
      'Platform work in quick commerce, learning what “operational” means at that scale.',
    stack: 'Go, Kafka, FastAPI, SQL, Kubernetes, Rancher',
  },
  {
    organisation: 'Scopely',
    title: 'AI Engineering Intern',
    place: 'Bangalore',
    dates: 'September 2025 to March 2026',
    detail:
      'Shipped LLM tooling end to end: a presentation-judging platform with evaluator pipelines, résumé shortlisting from GitHub metrics, and internal assistants moved to more reliable architectures with eval harnesses.',
    stack: 'Python, LlamaIndex, Temporal, Piston',
  },
  {
    organisation: 'CDAC India',
    title: 'Network Audit Intern',
    place: 'Remote',
    dates: 'July to August 2025',
    detail:
      'Built a Flask backend for automated vulnerability scanning: the glue between scanners, with normalised output and a web view for ops teams.',
    stack: 'Flask, Burp, Linux',
  },
  {
    organisation: 'CDAC India',
    title: 'Network Security Trainee',
    dates: 'June to July 2025',
    detail:
      'Simulated ping floods and unauthorised access, then shut them down with firewall rules and access lists.',
    stack: 'iptables, ACLs, Wireshark',
  },
  {
    organisation: 'CIMFR (CSIR)',
    title: 'Research Trainee',
    dates: 'July to August 2024',
    detail:
      'Research on social-media sentiment and engagement, with statistical baselines before anything fancy.',
    stack: 'Python, pandas, NLP',
  },
  {
    organisation: 'IEEE WiE, Bennett',
    title: 'Research Co-Head',
    dates: 'September 2023 to May 2024',
    detail:
      'Ran talks and paper clubs, and nudged undergraduates toward their first publications.',
  },
]

export function Experience() {
  return (
    <section className="section" id="experience" data-field="pink">
      <h2 className="head" data-reveal>
        Where I’ve worked
      </h2>
      <ul className="roles">
        {ROLES.map((role) => (
          <li key={`${role.organisation} ${role.title}`} data-reveal>
            <h3 className="title">{role.organisation}</h3>
            <div>
              <p>
                <strong>
                  {role.title}
                  {role.place ? `, ${role.place}` : null}
                </strong>
              </p>
              <p>{role.detail}</p>
              {role.stack ? <p>{role.stack}</p> : null}
            </div>
            <p className="role-dates">{role.dates}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
