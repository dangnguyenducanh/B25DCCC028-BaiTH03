import { Link } from 'react-router-dom'
import { AISLES } from '../features/products/aisles'

const REPO_URL = 'https://github.com/dangnguyenducanh/B25DCCC028-BaiTH03'

export default function Footer() {
  return (
    <footer className="site-footer frame">
      <div className="footer-upper">
        <div className="ftile ftile--statement">
          <p className="ftile-lead">Quần áo, trang sức và đồ điện tử, chọn xong là vào giỏ.</p>
          <p className="ftile-small">Dữ liệu sản phẩm lấy từ fakestoreapi.com.</p>
        </div>
        <nav className="ftile ftile--nav" aria-label="Các trang">
          <Link to="/">Cửa hàng</Link>
          <Link to="/cart">Giỏ hàng</Link>
          <Link to="/checkout">Thanh toán</Link>
          <Link to="/login">Đăng nhập</Link>
        </nav>
        <nav className="ftile ftile--aisles" aria-label="Gian hàng">
          {AISLES.map((aisle) => (
            <Link key={aisle.slug} to={`/?aisle=${aisle.slug}#catalogue`}>
              {aisle.label}
            </Link>
          ))}
        </nav>
        <div className="ftile ftile--source">
          <a href={REPO_URL} className="ftile-link">
            Mã nguồn trên GitHub
          </a>
          <p className="ftile-small">Bài thực hành 03 · B25DCCC028</p>
        </div>
      </div>
      <div className="footer-lower">
        <p className="ftile ftile--wordmark">ShopMini</p>
        <Link to="/cart" className="ftile ftile--cta">
          <span className="ftile-lead">Xem giỏ hàng</span>
          <svg className="cta-arrow" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true">
            <path d="M8 40 40 8M14 8h26v26" />
          </svg>
        </Link>
      </div>
    </footer>
  )
}
