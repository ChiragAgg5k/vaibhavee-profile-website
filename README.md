# Vaibhavee Singh — Portfolio

Personal portfolio site for Vaibhavee Singh (AI engineer).

**Live:** https://vaibhaveesingh.com/

![Homepage](docs/screenshot.png)

## Stack

- [TanStack Start](https://tanstack.com/start) (React 19, Vite 8, Nitro)
- TypeScript
- Hand-written CSS (no UI framework)
- Deployed as a static site on [Appwrite Sites](https://appwrite.io/sites)

## Sections

Intro, Experience, Projects, Publications, About, Recommendation and Contact.
Experience, projects and publications live in `src/content`; the build turns the
same data into `llms.txt` and `index.md` for agents. Other copy lives in the
matching file under `src/components`.

## Develop

```sh
bun install
bun run dev
```

App boots on http://localhost:3000.

## Build

```sh
bun run build
```

Outputs the static client bundle to `dist/client`. The `tsc --noEmit` pass runs
after Vite build to catch type regressions.

## Deploy

Deployment is handled by Appwrite Sites. Configuration lives in
[`appwrite.config.json`](./appwrite.config.json):

- Framework: `tanstack-start`
- Adapter: `static`
- Build: `npm run build`
- Output: `./dist/client`

### MCP server

`mcp/` is a read-only MCP server built from the same `src/content` data and run
as the Appwrite Function `vaibhavee-mcp`. Redeploy it whenever that data changes:

```sh
bun run build:mcp
appwrite functions create-deployment --function-id vaibhavee-mcp --code dist/mcp --activate
```

## Project layout

```
mcp/             # MCP server for AI assistants
src/
  content/       # Profile data, agent tools and Markdown versions
  components/    # Section components (Hero, Experience, Projects, …)
  routes/        # TanStack Router file-based routes
  styles.css     # All site styles (single sheet, layered breakpoints)
  router.ts
public/
  assets/        # Portrait, project screenshots
docs/
  screenshot.png # README hero shot
```

## License

Personal site — all rights reserved.
