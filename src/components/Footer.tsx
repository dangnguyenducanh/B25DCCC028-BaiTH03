import { Link } from 'react-router-dom'
import { CATEGORIES } from '../features/products/categories'
import { BrandMark } from './Header'

const REPO_URL = 'https://github.com/dangnguyenducanh/B25DCCC028-BaiTH03'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <BrandMark />
            <span className="brand-name">ShopMini</span>
          </Link>
          <p>Clothing, jewelry and electronics in one cart. Practice 03 · B25DCCC028.</p>
        </div>
        <nav className="footer-col" aria-label="Shop">
          <h2>Shop</h2>
          {CATEGORIES.map((category) => (
            <Link key={category.slug} to={`/?category=${category.slug}#for-you`}>
              {category.label}
            </Link>
          ))}
        </nav>
        <nav className="footer-col" aria-label="Account">
          <h2>Account</h2>
          <Link to="/cart">Cart</Link>
          <Link to="/checkout">Checkout</Link>
          <Link to="/login">Log in</Link>
        </nav>
        <div className="footer-col">
          <h2>About</h2>
          <a href={REPO_URL}>Source on GitHub</a>
          <a href="https://fakestoreapi.com">Fake Store API</a>
        </div>
      </div>
    </footer>
  )
}
