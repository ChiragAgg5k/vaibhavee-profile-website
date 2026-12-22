import { createMcpHandler } from '@modelcontextprotocol/server'
import { CARD, ENDPOINT } from '../src/content/card'
import { create } from './server'

type Context = {
  req: {
    method: string
    path: string
    url: string
    headers: Record<string, string>
    bodyText: string
  }
  res: {
    text: (
      body: string,
      status?: number,
      headers?: Record<string, string>,
    ) => unknown
  }
  error: (message: string) => void
}

const CORS: Record<string, string> = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, POST, OPTIONS',
  'access-control-allow-headers': '*',
}

const PATH = new URL(ENDPOINT).pathname

const handler = createMcpHandler(create, {
  responseMode: 'json',
  // A function returns one complete response, so it cannot hold a stream open.
  maxSubscriptions: 0,
})

const respond = async (request: Context['req']): Promise<Response> => {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204 })
  }
  if (request.path === `${PATH}/server-card` && request.method === 'GET') {
    return new Response(JSON.stringify(CARD), {
      headers: { 'content-type': 'application/mcp-server-card+json' },
    })
  }
  if (request.path !== PATH) {
    return Response.json(
      { error: `Not found. The MCP server is at ${ENDPOINT}` },
      { status: 404 },
    )
  }
  return handler.fetch(
    new Request(ENDPOINT, {
      method: request.method,
      headers: request.headers,
      body: request.method === 'POST' ? request.bodyText : undefined,
    }),
  )
}

export default async ({ req, res, error }: Context): Promise<unknown> => {
  try {
    const response = await respond(req)
    return res.text(await response.text(), response.status, {
      ...Object.fromEntries(response.headers),
      ...CORS,
    })
  } catch (cause) {
    error(String(cause))
    return res.text('{"error":"Internal error"}', 500, {
      'content-type': 'application/json',
      ...CORS,
    })
  }
}
