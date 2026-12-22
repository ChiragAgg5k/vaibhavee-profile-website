import { createFileRoute } from '@tanstack/react-router'
import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { Experience } from '../components/Experience'
import { Hero } from '../components/Hero'
import { Papers } from '../components/Papers'
import { Photos } from '../components/Photos'
import { Projects } from '../components/Projects'
import { Testimonial } from '../components/Testimonial'

export const Route = createFileRoute('/')({
  component: Portfolio,
})

function Portfolio() {
  return (
    <>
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
