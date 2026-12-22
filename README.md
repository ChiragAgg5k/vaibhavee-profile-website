# Vaibhavee Singh — Portfolio

Personal portfolio site for Vaibhavee Singh (AI Engineering, ML Research, SWE),
built around the line "holds up at 3 a.m."

**Live:** https://vaibhaveesingh.com/

![Homepage](docs/screenshot.png)

## Stack

- [TanStack Start](https://tanstack.com/start) (React 19, Vite 8, Nitro)
- TypeScript
- Hand-written CSS (no UI framework)
- Deployed as a static site on [Appwrite Sites](https://appwrite.io/sites)

## Sections

- **Hero**: the headline changes ink where the day field meets the night field
- **About**: background, portrait, what she's looking for
- **AgentFlight**: pick a fault rate and compare the published benchmark results
- **Energy Forecast Desk**: walkthrough video and findings
- **Projects**, **Experience**, **Testimonial**, **Papers**, **Tools**, **Contact**

Benchmark figures come from `docs/results.md` in the
[AgentFlight](https://github.com/Vaibhavee89/AgentFlight) repository.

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

## Project layout

```
src/
  components/    # Section components (Hero, AgentFlight, Projects, …)
  hooks/         # Scroll reveal
  routes/        # TanStack Router file-based routes
  styles.css     # All site styles (single sheet, layered breakpoints)
  router.ts
public/
  assets/        # Portrait, project screenshots and video
docs/
  screenshot.png # README hero shot
```

## License

Personal site — all rights reserved.
