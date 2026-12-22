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
  icons: [
    {
      src: `${PROFILE.url}apple-touch-icon.png`,
      mimeType: 'image/png',
      sizes: ['180x180'],
    },
  ],
  remotes: [
    {
      type: 'streamable-http',
      url: 'https://vaibhavee-mcp.sgp.appwrite.run/mcp',
    },
  ],
}

export const ENDPOINT = CARD.remotes[0].url
