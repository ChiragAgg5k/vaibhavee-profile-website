import { ENDPOINT } from './card'
import { PAPERS } from './papers'
import { PROFILE } from './profile'
import { EXTRAS, PROJECTS } from './projects'
import { ROLES } from './roles'
import { TOOLS } from './tools'

const link = (name: string, href?: string): string =>
  href ? `[${name}](${href})` : name

const contact = `- Email: ${PROFILE.email}
- [Résumé](${PROFILE.resume})
- [GitHub](${PROFILE.github})
- [LinkedIn](${PROFILE.linkedin})`

export const llms = (): string => `# ${PROFILE.name}

> ${PROFILE.summary}

${PROFILE.availability}

## When to use this site

- Checking whether ${PROFILE.name} fits an AI engineering, ML research or software role: read the full profile below.
- Finding work on agents, MCP connectors, LLM evaluation or data platforms: see the projects.
- Getting in touch about a role or project: send an email. There is no form or account.

## MCP server

Connect to ${ENDPOINT} over Streamable HTTP. It is read-only and needs no sign-in. Tools: ${TOOLS.map((tool) => tool.name).join(', ')}.

Browsers with WebMCP can call get_profile, list_experience, search_projects and show_section on the homepage.

## Pages

- [Full profile in Markdown](${PROFILE.url}index.md): experience, projects, publications and contact
- [Homepage](${PROFILE.url}): the same content with screenshots and photos
- [Privacy](${PROFILE.url}privacy/): what the site records about visitors

## Projects

${PROJECTS.map((project) => `- ${link(project.name, project.href)}: ${project.description}`).join('\n')}

## Contact

${contact}
`

export const profile = (): string => `# ${PROFILE.name}, ${PROFILE.title}

${PROFILE.summary}

${PROFILE.availability}

Education: ${PROFILE.education}

## Experience

${ROLES.map(
  (role) => `### ${role.title}, ${role.organisation}

${role.dates}

${role.points.map((point) => `- ${point}`).join('\n')}`,
).join('\n\n')}

## Projects

${PROJECTS.map(
  (project) => `### ${link(project.name, project.href)}

${project.description}

Built with ${project.stack}`,
).join('\n\n')}

### Also built

${EXTRAS.map((extra) => `- ${link(extra.name, extra.href)}, ${extra.description}`).join('\n')}

## Publications

${PAPERS.map((paper) => `- ${link(paper.title, paper.href)}. ${paper.source}`).join('\n')}

## Contact

${contact}
`
