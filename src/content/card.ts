import { PROFILE } from './profile'

export const CARD = {
  $schema:
    'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
  name: 'com.vaibhaveesingh/portfolio',
  title: 'Vaibhavee Singh portfolio',
  description:
    'Read the experience, projects and publications of Vaibhavee Singh, AI engineer.',
  version: '1.0.0',
  websiteUrl: PROFILE.url,
  remotes: [
    {
      type: 'streamable-http',
      url: 'https://vaibhavee-mcp.sgp.appwrite.run/mcp',
    },
  ],
}

export const ENDPOINT = CARD.remotes[0].url
