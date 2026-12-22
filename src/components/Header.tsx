import { useEffect, useState } from 'react'

const HEIGHT = 72

/** Takes the ground and ink of whichever section sits beneath it. */
export function Header() {
  const [field, setField] = useState('pink')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setField((entry.target as HTMLElement).dataset.field ?? 'pink')
          }
        }
      },
      {
        rootMargin: `-${HEIGHT - 1}px 0px -${window.innerHeight - HEIGHT}px 0px`,
      },
    )
    document
      .querySelectorAll('[data-field]:not(.header)')
      .forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="header" data-field={field}>
      <a className="wordmark" href="#top">
        Vaibhavee Singh
      </a>
      <nav aria-label="Main">
        <a className="link" href="#projects">
          Projects
        </a>
        <a className="link" href="#experience">
          Experience
        </a>
        <a className="link" href="#papers">
          Papers
        </a>
      </nav>
      <a className="button" href="#contact">
        Get in touch
      </a>
    </header>
  )
}
