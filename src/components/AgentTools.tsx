import { useEffect } from 'react'
import { TOOLS } from '../content/tools'

type PageTool = {
  name: string
  title: string
  description: string
  inputSchema: object
  annotations?: { readOnlyHint: boolean }
  execute: (input: Record<string, unknown>) => Promise<unknown>
}

type ModelContext = {
  registerTool: (tool: PageTool, options: { signal: AbortSignal }) => unknown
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

const PAGE_TOOLS: Array<PageTool> = [
  ...TOOLS.map(({ name, title, description, inputSchema, execute }) => ({
    name,
    title,
    description,
    inputSchema,
    annotations: { readOnlyHint: true },
    execute: async (input: Record<string, unknown>) => execute(input),
  })),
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
    for (const tool of PAGE_TOOLS) {
      context.registerTool(tool, { signal: controller.signal })
    }
    return () => controller.abort()
  }, [])

  return null
}
