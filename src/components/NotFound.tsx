import { Link } from '@tanstack/react-router'

export function NotFound() {
  return (
    <main className="page not-found">
      <h1>Page not found</h1>
      <p className="lead">It may have moved, or the link may be wrong.</p>
      <Link to="/" className="button">
        Go to the homepage
      </Link>
    </main>
  )
}
