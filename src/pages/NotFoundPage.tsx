import { Link, useLocation } from 'react-router-dom'

export default function NotFoundPage() {
  const { pathname } = useLocation()

  return (
    <section className="page frame not-found enter" aria-labelledby="nf-title">
      <p className="nf-code" aria-hidden="true">
        404
      </p>
      <div>
        <h1 id="nf-title">Không có trang này</h1>
        <p>
          Đường dẫn <code>{pathname}</code> không thuộc ShopMini.
        </p>
        <Link to="/" className="btn btn-primary">
          Về cửa hàng
        </Link>
      </div>
    </section>
  )
}
