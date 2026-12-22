import { fromJsonSchema, McpServer } from '@modelcontextprotocol/server'
import { CARD } from '../src/content/card'
import { profile } from '../src/content/markdown'
import { PROFILE } from '../src/content/profile'
import { TOOLS } from '../src/content/tools'

export const create = (): McpServer => {
  const server = new McpServer(
    {
      name: CARD.name,
      title: CARD.title,
      version: CARD.version,
      websiteUrl: CARD.websiteUrl,
      icons: CARD.icons,
    },
    {
      instructions: `Read-only facts about ${PROFILE.name}, ${PROFILE.title}. Start with get_profile for availability and contact links, then list_experience for past roles or search_projects for work with a given technology. To get in touch, use the email address in the profile.`,
    },
  )

  for (const tool of TOOLS) {
    server.registerTool(
      tool.name,
      {
        title: tool.title,
        description: tool.description,
        inputSchema: fromJsonSchema<Record<string, unknown>>(tool.inputSchema),
        outputSchema: fromJsonSchema<Record<string, unknown>>(
          tool.outputSchema,
        ),
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
      },
      async (input) => {
        const result = tool.execute(input)
        return {
          content: [{ type: 'text', text: JSON.stringify(result) }],
          structuredContent: result,
        }
      },
    )
  }

  server.registerResource(
    'profile',
    `${PROFILE.url}index.md`,
    {
      title: 'Full profile',
      description:
        'Experience, projects, publications and contact details in Markdown.',
      mimeType: 'text/markdown',
    },
    async (uri) => ({
      contents: [{ uri: uri.href, mimeType: 'text/markdown', text: profile() }],
    }),
  )

  return server
}
