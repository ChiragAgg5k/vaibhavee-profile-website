import { Link } from '@tanstack/react-router'

export function NotFound() {
  return (
    <main className="section not-found" data-field="navy">
      <h1 className="head">This page didn’t hold up</h1>
      <p className="lead">
        Nothing lives at this address. It may have moved, or never existed.
      </p>
      <p>
        <Link to="/" className="button">
          Go to the homepage
        </Link>
      </p>
    </main>
  )
}
