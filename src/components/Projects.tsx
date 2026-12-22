import { useEffect, useRef, useState } from 'react'

type Project = {
  name: string
  description: string
  stack: string
  link: string
  href: string
  image: { src: string; alt: string; width: number; height: number }
}

type Extra = {
  name: string
  description: string
  href?: string
}

const PROJECTS: Array<Project> = [
  {
    name: 'Estate assistant',
    description:
      'Answers questions about two property companies from their public pages, cites every passage, and says “I don’t have that” when it doesn’t.',
    stack: 'Python, hybrid retrieval, held-out evals',
    link: 'Live app',
    href: 'https://realestate-chatbot-bzc7.onrender.com',
    image: {
      src: '/assets/projects/estate-assistant.webp',
      alt: 'Estate assistant answering a question, with its sources listed beside the answer',
      width: 1440,
      height: 900,
    },
  },
  {
    name: 'DSA Study Bot',
    description:
      'A Socratic tutor for data structures and algorithms. It won’t hand you the answer.',
    stack: 'TypeScript, Groq',
    link: 'Live app',
    href: 'https://dsa-study-bot.vercel.app',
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
    link: 'Code',
    href: 'https://github.com/Vaibhavee89/NetAudit',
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
      'Shifts household load between solar and grid as time-of-use tariffs change. Built in 24 hours at HackCBS.',
    stack: 'TypeScript, Next.js, Firebase',
    link: 'Live app',
    href: 'https://prabhawatt.vercel.app/',
    image: {
      src: '/assets/projects/prabhawatt.webp',
      alt: 'PrabhaWatt dashboard with solar output, battery status and tariff history',
      width: 1440,
      height: 810,
    },
  },
]

const EXTRAS: Array<Extra> = [
  {
    name: 'MCP servers',
    description:
      'Nine Google services and a leave-management system for Claude',
    href: 'https://github.com/Vaibhavee89?tab=repositories&q=MCP',
  },
  {
    name: 'FirstRound.AI',
    description: 'Voice agent that runs first-round interviews by web or phone',
    href: 'https://github.com/Vaibhavee89/FirstRound.AI',
  },
  {
    name: 'Inquiro',
    description: 'AI research assistant (private)',
  },
  {
    name: 'Cloud Architect',
    description: 'Plain language to cloud diagrams and Terraform (private)',
  },
  {
    name: 'AWS Security Monitor',
    description: 'Real-time monitoring, thousands of events a month (private)',
  },
]

export function Projects() {
  const [active, setActive] = useState(0)
  const list = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const rows = Array.from(list.current?.children ?? [])
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(rows.indexOf(entry.target))
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    rows.forEach((row) => observer.observe(row))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section" id="projects" data-field="navy">
      <h2 className="head" data-reveal>
        More things I’ve built
      </h2>
      <div className="ledger">
        <ul className="ledger-rows" ref={list}>
          {PROJECTS.map((project, index) => (
            <li
              key={project.name}
              className={index === active ? 'is-active' : undefined}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              data-reveal
            >
              <img {...project.image} loading="lazy" />
              <h3 className="title">
                <a href={project.href} target="_blank" rel="noreferrer">
                  {project.name}
                </a>
              </h3>
              <p>{project.description}</p>
              <p>
                {project.stack}.{' '}
                <span className="link-plain">{project.link}</span>
              </p>
            </li>
          ))}
        </ul>
        <div className="ledger-preview" aria-hidden="true">
          {PROJECTS.map((project, index) => (
            <img
              key={project.name}
              {...project.image}
              alt=""
              loading="lazy"
              className={index === active ? 'is-active' : undefined}
            />
          ))}
        </div>
      </div>
      <ul className="extras">
        {EXTRAS.map((extra) => (
          <li key={extra.name} data-reveal>
            <strong>
              {extra.href ? (
                <a
                  className="link-plain"
                  href={extra.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {extra.name}
                </a>
              ) : (
                extra.name
              )}
            </strong>
            <span>{extra.description}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
