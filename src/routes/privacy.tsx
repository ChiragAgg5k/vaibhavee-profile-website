import { Link, createFileRoute } from '@tanstack/react-router'
import { PROFILE } from '../content/profile'

export const Route = createFileRoute('/privacy')({
  head: () => ({
    meta: [
      { title: 'Privacy, Vaibhavee Singh' },
      {
        name: 'description',
        content: 'What vaibhaveesingh.com records about visitors.',
      },
      { property: 'og:title', content: 'Privacy, Vaibhavee Singh' },
      { property: 'og:url', content: `${PROFILE.url}privacy/` },
    ],
    links: [{ rel: 'canonical', href: `${PROFILE.url}privacy/` }],
  }),
  component: Privacy,
})

function Privacy() {
  return (
    <main className="page document">
      <Link to="/">Back to the homepage</Link>
      <h1>Privacy</h1>
      <p className="lead">
        This is a personal portfolio. It has no accounts or forms, sets no
        analytics cookies, and sells nothing about you.
      </p>
      <h2>Visitor statistics</h2>
      <p>
        The site uses Appwrite Analytics to count visits. For each visit it
        records the page, the referring site, your browser and device type, an
        approximate location (country, region and city), how far you scrolled,
        how long the page was open, and which outside links you clicked. Your IP
        address is used to work out the location and is not stored with the
        visit.
      </p>
      <p>
        Visits are kept for 180 days. If Do Not Track is on in your browser,
        nothing is recorded.
      </p>
      <h2>AI assistants</h2>
      <p>
        Assistants can read this portfolio through a public MCP server hosted on
        Appwrite. Its log keeps the time, the result and the name of the
        connecting app, but not what was asked.
      </p>
      <h2>Other services</h2>
      <p>
        Appwrite hosts the site, and the typeface loads from Google Fonts. Both
        receive your IP address when your browser asks them for files. Links to
        GitHub, LinkedIn, project demos and the résumé lead to sites with their
        own policies.
      </p>
      <h2>Questions</h2>
      <p>
        If you send an email, it is used only to reply to you. For anything
        about this page, write to{' '}
        <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
      </p>
    </main>
  )
}
