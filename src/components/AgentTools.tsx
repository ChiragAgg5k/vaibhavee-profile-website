import { useEffect } from 'react'
import { PAPERS } from '../content/papers'
import { PROFILE } from '../content/profile'
import { PROJECTS } from '../content/projects'
import { ROLES } from '../content/roles'

type Tool = {
  name: string
  title: string
  description: string
  inputSchema: object
  annotations?: { readOnlyHint: boolean }
  execute: (input: Record<string, unknown>) => Promise<unknown>
}

type ModelContext = {
  registerTool: (tool: Tool, options: { signal: AbortSignal }) => unknown
}

declare global {
  interface Document {
    modelContext?: ModelContext
  }
  interface Navigator {
    modelContext?: ModelContext
  }
}

const SECTIONS = [
  'experience',
  'projects',
  'publications',
  'about',
  'photos',
  'contact',
]

const TOOLS: Array<Tool> = [
  {
    name: 'get_profile',
    title: 'Get profile',
    description:
      'Get a summary of Vaibhavee Singh: current availability, education, publications, résumé and contact links. Use it first when assessing fit for a role.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    execute: async () => ({ ...PROFILE, publications: PAPERS }),
  },
  {
    name: 'list_experience',
    title: 'List experience',
    description:
      'List every role with its organisation, dates, achievements and technologies, newest first.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    execute: async () => ({ roles: ROLES }),
  },
  {
    name: 'search_projects',
    title: 'Search projects',
    description:
      'Find projects whose name, description or stack contains a word, such as "Python" or "agent". Returns every project when no query is given.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'A word or phrase to match, ignoring case',
        },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    execute: async (input) => {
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
  {
    name: 'show_section',
    title: 'Show section',
    description: 'Scroll the page to a section so the visitor can see it.',
    inputSchema: {
      type: 'object',
      properties: {
        section: {
          type: 'string',
          enum: SECTIONS,
          description: 'The section to show',
        },
      },
      required: ['section'],
      additionalProperties: false,
    },
    execute: async (input) => {
      const section = SECTIONS.find((name) => name === input.section)
      if (!section) {
        throw new Error(`Unknown section. Use one of: ${SECTIONS.join(', ')}`)
      }
      document.getElementById(section)?.scrollIntoView()
      return { shown: section }
    },
  },
]

export function AgentTools() {
  useEffect(() => {
    const context = document.modelContext ?? navigator.modelContext
    if (!context) {
      return
    }
    const controller = new AbortController()
    for (const tool of TOOLS) {
      context.registerTool(tool, { signal: controller.signal })
    }
    return () => controller.abort()
  }, [])

  return null
}
