import { createFileRoute } from '@tanstack/react-router'
import { About } from '../components/About'
import { AgentTools } from '../components/AgentTools'
import { Contact } from '../components/Contact'
import { Experience } from '../components/Experience'
import { Hero } from '../components/Hero'
import { Papers } from '../components/Papers'
import { Photos } from '../components/Photos'
import { Projects } from '../components/Projects'
import { Testimonial } from '../components/Testimonial'
import { PROFILE } from '../content/profile'

export const Route = createFileRoute('/')({
  head: () => ({
    links: [
      { rel: 'canonical', href: PROFILE.url },
      { rel: 'alternate', type: 'text/markdown', href: '/index.md' },
    ],
  }),
  component: Portfolio,
})

function Portfolio() {
  return (
    <>
      <AgentTools />
      <Hero />
      <div className="page">
        <main>
          <Experience />
          <Projects />
          <Papers />
          <About />
          <Photos />
          <Testimonial />
        </main>
        <Contact />
      </div>
    </>
  )
}
