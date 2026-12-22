import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { defineConfig } from 'vite'
import viteReact from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { CARD } from './src/content/card'
import { llms, profile } from './src/content/markdown'

const agents = (): Plugin => ({
  name: 'agents',
  applyToEnvironment: (environment) => environment.name === 'client',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llms() })
    this.emitFile({ type: 'asset', fileName: 'index.md', source: profile() })
    this.emitFile({
      type: 'asset',
      fileName: '.well-known/mcp/server-card.json',
      source: JSON.stringify(CARD, null, 2),
    })
  },
})

export default defineConfig({
  server: {
    port: 3000,
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tanstackStart({
      srcDirectory: 'src',
      prerender: {
        enabled: true,
        autoSubfolderIndex: true,
        autoStaticPathsDiscovery: true,
        crawlLinks: true,
      },
    }),
    viteReact(),
    agents(),
  ],
})
