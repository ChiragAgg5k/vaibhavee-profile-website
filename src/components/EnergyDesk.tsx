import { useEffect, useRef, useState } from 'react'

export function EnergyDesk() {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const element = video.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        // Autoplay can be refused (low power mode); the poster and button remain.
        element.play().catch(() => undefined)
      },
      { threshold: 0.25 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const toggle = (): void => {
    const element = video.current
    if (!element) return
    if (element.paused) void element.play()
    else element.pause()
  }

  return (
    <section className="section energy" id="energy" data-field="dusk">
      <div className="energy-media" data-reveal>
        <video
          ref={video}
          src="/assets/projects/energy-desk.mp4"
          poster="/assets/projects/energy-desk.webp"
          width="1280"
          height="720"
          muted
          loop
          playsInline
          preload="none"
          aria-label="Walkthrough of Energy Forecast Desk"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <button className="link-plain" type="button" onClick={toggle}>
          {playing ? 'Pause the walkthrough' : 'Play the walkthrough'}
        </button>
      </div>
      <div className="stack">
        <h2 className="head" data-reveal>
          Wind, minus hindsight
        </h2>
        <p className="lead" data-reveal>
          Energy Forecast Desk shows British power buyers the wind forecast they
          actually had when they committed, then how wrong it was.
        </p>
        <p data-reveal>
          In January 2026 the forecast ran 15.5% above metered wind on average.
          The tool turns that error into a safety buffer: 4.1 GW covers nine
          hours in ten.
        </p>
        <p data-reveal>React, FastAPI, Elexon data</p>
        <p data-reveal>
          <a
            className="button"
            href="https://frontend-five-pearl-71.vercel.app/?tab=home&cutoff=09%3A20"
            target="_blank"
            rel="noreferrer"
          >
            Open the live app
          </a>
        </p>
      </div>
    </section>
  )
}
