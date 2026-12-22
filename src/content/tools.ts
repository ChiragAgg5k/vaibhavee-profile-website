import { PAPERS } from './papers'
import { PROFILE } from './profile'
import { PROJECTS } from './projects'
import { ROLES } from './roles'

type Schema = {
  type: 'object'
  properties: Record<string, object>
  required?: Array<string>
  additionalProperties?: boolean
}

export type Tool = {
  name: string
  title: string
  description: string
  inputSchema: Schema
  outputSchema: Schema
  execute: (input: Record<string, unknown>) => Record<string, unknown>
}

const text = (description: string): object => ({ type: 'string', description })

const list = (
  description: string,
  properties: Record<string, object>,
  required: Array<string>,
): object => ({
  type: 'array',
  description,
  items: { type: 'object', properties, required },
})

const EMPTY: Schema = {
  type: 'object',
  properties: {},
  additionalProperties: false,
}

export const TOOLS: Array<Tool> = [
  {
    name: 'get_profile',
    title: 'Get profile',
    description:
      'Get a summary of Vaibhavee Singh: current availability, education, publications, résumé and contact links. Use it first when assessing fit for a role.',
    inputSchema: EMPTY,
    outputSchema: {
      type: 'object',
      properties: {
        name: text('Full name'),
        title: text('Job title'),
        url: text('Portfolio address'),
        summary: text('Short professional summary'),
        availability: text('Roles and locations being considered'),
        education: text('Degree, university and year'),
        email: text('Contact email'),
        resume: text('Link to the résumé PDF'),
        github: text('GitHub profile'),
        linkedin: text('LinkedIn profile'),
        publications: list(
          'Papers and book chapters',
          {
            title: text('Title'),
            source: text('Authors, venue and date'),
            summary: text('What the work covers'),
            href: text('Link to the publication'),
          },
          ['title', 'source'],
        ),
      },
      required: Object.keys(PROFILE).concat('publications'),
    },
    execute: () => ({ ...PROFILE, publications: PAPERS }),
  },
  {
    name: 'list_experience',
    title: 'List experience',
    description:
      'List every role with its organisation, dates, achievements and technologies, newest first.',
    inputSchema: EMPTY,
    outputSchema: {
      type: 'object',
      properties: {
        roles: list(
          'Roles, newest first',
          {
            title: text('Job title'),
            organisation: text('Employer or institution'),
            dates: text('Start and end month'),
            points: {
              type: 'array',
              items: { type: 'string' },
              description: 'Achievements',
            },
            stack: text('Technologies used'),
          },
          ['title', 'organisation', 'dates', 'points'],
        ),
      },
      required: ['roles'],
    },
    execute: () => ({ roles: ROLES }),
  },
  {
    name: 'search_projects',
    title: 'Search projects',
    description:
      'Find projects whose name, description or stack contains a word, such as "Python" or "agent". Returns every project when no query is given.',
    inputSchema: {
      type: 'object',
      properties: { query: text('A word or phrase to match, ignoring case') },
      additionalProperties: false,
    },
    outputSchema: {
      type: 'object',
      properties: {
        projects: list(
          'Matching projects',
          {
            name: text('Project name'),
            description: text('What it does and any measured result'),
            stack: text('Technologies used'),
            href: text('Link to the app or code'),
          },
          ['name', 'description', 'stack', 'href'],
        ),
      },
      required: ['projects'],
    },
    execute: (input) => {
      const query = String(input.query ?? '')
        .trim()
        .toLowerCase()
      const projects = PROJECTS.map(({ name, description, stack, href }) => ({
        name,
        description,
        stack,
        href,
      }))
      return {
        projects: projects.filter((project) =>
          `${project.name} ${project.description} ${project.stack}`
            .toLowerCase()
            .includes(query),
        ),
      }
    },
  },
]
