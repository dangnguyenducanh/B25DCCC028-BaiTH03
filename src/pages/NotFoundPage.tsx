import { Link, useLocation } from 'react-router-dom'

export default function NotFoundPage() {
  const { pathname } = useLocation()

  return (
    <div className="container page">
      <div className="card not-found">
        <p className="nf-code" aria-hidden="true">
          404
        </p>
        <h1>Page not found</h1>
        <p className="muted">
          <code>{pathname}</code> is not a page on ShopMini.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to the shop
        </Link>
      </div>
    </div>
  )
}
