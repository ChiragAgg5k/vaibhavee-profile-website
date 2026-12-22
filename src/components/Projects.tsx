type Project = {
  name: string
  description: string
  stack: string
  href: string
  link: string
  image: { src: string; alt: string; width: number; height: number }
}

type Extra = {
  name: string
  description: string
  href?: string
}

const PROJECTS: Array<Project> = [
  {
    name: 'AgentFlight',
    description:
      'An agent runtime that logs every step, so a crashed run can resume where it stopped. In its kill test it recovered 30 of 30 runs without repeating a finished tool call; a plain agent loop recovered 20.',
    stack: 'Go',
    href: 'https://github.com/Vaibhavee89/AgentFlight',
    link: 'View code',
    image: {
      src: '/assets/projects/agentflight-timeline.webp',
      alt: 'AgentFlight run timeline showing a tool call that timed out and was retried',
      width: 1200,
      height: 760,
    },
  },
  {
    name: 'Energy Forecast Desk',
    description:
      'Shows British power buyers the wind forecast they had at decision time, then how wrong it was. In January 2026 it ran 15.5% above metered wind, which the tool turns into a safety buffer.',
    stack: 'React, FastAPI, Elexon data',
    href: 'https://frontend-five-pearl-71.vercel.app/?tab=home&cutoff=09%3A20',
    link: 'Open app',
    image: {
      src: '/assets/projects/energy-desk.webp',
      alt: 'Energy Forecast Desk comparing forecast and actual wind generation',
      width: 1250,
      height: 781,
    },
  },
  {
    name: 'Real estate assistant',
    description:
      'Answers questions about two property companies from their public pages. It cites its sources and says so when the data has no answer.',
    stack: 'Python, hybrid retrieval, held-out evals',
    href: 'https://realestate-chatbot-bzc7.onrender.com',
    link: 'Open app',
    image: {
      src: '/assets/projects/estate-assistant.webp',
      alt: 'Real estate assistant answering a question with its sources listed',
      width: 1440,
      height: 900,
    },
  },
  {
    name: 'DSA Study Bot',
    description:
      'A tutor for data structures and algorithms that gives hints and study plans instead of solutions.',
    stack: 'TypeScript, Groq',
    href: 'https://dsa-study-bot.vercel.app',
    link: 'Open app',
    image: {
      src: '/assets/projects/dsa-study-bot.webp',
      alt: 'DSA Study Bot showing a study plan with the next three problems',
      width: 800,
      height: 450,
    },
  },
  {
    name: 'NetAudit',
    description:
      'Network discovery, port scans, vulnerability checks and packet capture in one web app, with PDF reports.',
    stack: 'Python, Flask, Nmap',
    href: 'https://github.com/Vaibhavee89/NetAudit',
    link: 'View code',
    image: {
      src: '/assets/projects/netaudit.webp',
      alt: 'NetAudit dashboard with scan, audit and traffic tools',
      width: 1380,
      height: 863,
    },
  },
  {
    name: 'PrabhaWatt',
    description:
      'Shifts household load between solar and grid as time-of-use tariffs change. Top 10 of 500+ teams at Luminous Techno-X 2024.',
    stack: 'TypeScript, Next.js, Firebase',
    href: 'https://prabhawatt.vercel.app/',
    link: 'Open app',
    image: {
      src: '/assets/projects/prabhawatt.webp',
      alt: 'PrabhaWatt dashboard with solar output, battery status and tariff history',
      width: 1040,
      height: 650,
    },
  },
]

const EXTRAS: Array<Extra> = [
  {
    name: 'MCP servers',
    description: 'for nine Google services and leave management',
    href: 'https://github.com/Vaibhavee89?tab=repositories&q=MCP',
  },
  {
    name: 'FirstRound.AI',
    description: 'a voice agent for first-round interviews',
    href: 'https://github.com/Vaibhavee89/FirstRound.AI',
  },
  {
    name: 'Career Brain',
    description: 'a personal knowledge base with an MCP server',
    href: 'https://github.com/Vaibhavee89/Career-Brain',
  },
  { name: 'Inquiro', description: 'an AI research assistant (private)' },
  {
    name: 'Cloud Architect',
    description: 'plain language to diagrams and Terraform (private)',
  },
  {
    name: 'AWS Security Monitor',
    description: 'real-time event monitoring (private)',
  },
]

export function Projects() {
  return (
    <section className="section" id="projects">
      <h2>Projects</h2>
      <ul className="projects">
        {PROJECTS.map((project) => (
          <li key={project.name}>
            <div className="frame">
              <img {...project.image} loading="lazy" />
            </div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <p className="meta">{project.stack}</p>
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.link}: ${project.name}`}
            >
              {project.link}
            </a>
          </li>
        ))}
      </ul>
      <div className="split extras">
        <h3>Also built</h3>
        <ul>
          {EXTRAS.map((extra) => (
            <li key={extra.name}>
              {extra.href ? (
                <a href={extra.href} target="_blank" rel="noreferrer">
                  {extra.name}
                </a>
              ) : (
                <strong>{extra.name}</strong>
              )}
              , {extra.description}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
