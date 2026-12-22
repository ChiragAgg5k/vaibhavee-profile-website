import { createFileRoute } from '@tanstack/react-router'
import { About } from '../components/About'
import { AgentFlight } from '../components/AgentFlight'
import { Contact } from '../components/Contact'
import { EnergyDesk } from '../components/EnergyDesk'
import { Experience } from '../components/Experience'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { Papers } from '../components/Papers'
import { Projects } from '../components/Projects'
import { Testimonial } from '../components/Testimonial'
import { Tools } from '../components/Tools'
import { useReveal } from '../hooks/useReveal'

export const Route = createFileRoute('/')({
  component: Portfolio,
})

function Portfolio() {
  useReveal()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <AgentFlight />
        <EnergyDesk />
        <Projects />
        <Experience />
        <Testimonial />
        <Papers />
        <Tools />
      </main>
      <Contact />
    </>
  )
}
