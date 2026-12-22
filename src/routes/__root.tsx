import type { ReactNode } from 'react'
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import appCss from '../styles.css?url'
import { NotFound } from '../components/NotFound'

const umamiWebsiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID
const siteUrl = 'https://vaibhaveesingh.com/'
const siteTitle = 'Vaibhavee Singh — AI Engineer Portfolio'
const siteDescription =
  'Vaibhavee Singh is an AI engineer working on LLM systems that hold up in production. Previously at Blinkit and Scopely, published with IEEE.'
const previewImage = `${siteUrl}assets/vaibhavee.jpeg`
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Vaibhavee Singh',
  url: siteUrl,
  image: previewImage,
  jobTitle: 'AI Engineer',
  description: siteDescription,
  email: 'mailto:vaibhaveesingh89@gmail.com',
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Bennett University',
  },
  sameAs: [
    'https://github.com/Vaibhavee89',
    'https://www.linkedin.com/in/vaibhavee-singh-1b7996252/',
    'https://x.com/VaibhaveeSingh3',
  ],
  knowsAbout: [
    'Artificial intelligence',
    'Machine learning',
    'Large language models',
    'Software engineering',
    'Cybersecurity',
  ],
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width,initial-scale=1' },
      { title: siteTitle },
      { name: 'description', content: siteDescription },
      { name: 'theme-color', content: '#f9a3c0' },
      { name: 'robots', content: 'index,follow' },
      { name: 'author', content: 'Vaibhavee Singh' },
      {
        name: 'keywords',
        content:
          'Vaibhavee Singh, AI engineer, machine learning, LLM, software engineer, Blinkit, Scopely, Bennett University',
      },
      { property: 'og:type', content: 'profile' },
      { property: 'og:site_name', content: 'Vaibhavee Singh' },
      { property: 'og:title', content: siteTitle },
      { property: 'og:description', content: siteDescription },
      { property: 'og:url', content: siteUrl },
      { property: 'og:image', content: previewImage },
      { property: 'og:image:alt', content: 'Portrait of Vaibhavee Singh' },
      { property: 'profile:first_name', content: 'Vaibhavee' },
      { property: 'profile:last_name', content: 'Singh' },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: siteTitle },
      { name: 'twitter:description', content: siteDescription },
      { name: 'twitter:image', content: previewImage },
      { name: 'twitter:image:alt', content: 'Portrait of Vaibhavee Singh' },
    ],
    links: [
      { rel: 'canonical', href: siteUrl },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: '',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Epilogue:wght@400;500;900&display=swap',
      },
      { rel: 'stylesheet', href: appCss },
    ],
    scripts: [
      {
        // Hidden entrance states only apply once scripts are known to run.
        children: `document.documentElement.classList.add('js')`,
      },
      {
        type: 'application/ld+json',
        children: JSON.stringify(personSchema),
      },
      ...(umamiWebsiteId
        ? [
            {
              defer: true,
              src: 'https://cloud.umami.is/script.js',
              'data-website-id': umamiWebsiteId,
            },
          ]
        : []),
    ],
  }),
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

// Re-export for unused import suppression when routes are empty.
export { Outlet }
