import type { FormEvent } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useAppSelector } from '../app/hooks'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'
import { selectCartCount } from '../features/cart/cartSlice'
import { CartIcon, MoonIcon, SearchIcon, SunIcon } from './Icons'

export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <CartIcon size={18} />
    </span>
  )
}

export default function Header() {
  const count = useAppSelector(selectCartCount)
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { pathname } = useLocation()
  const query = searchParams.get('q') ?? ''

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('q')
    const term = typeof value === 'string' ? value.trim() : ''
    navigate(term ? `/?q=${encodeURIComponent(term)}#for-you` : '/#for-you')
  }

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-note">Products from the Fake Store API</span>
          <div className="topbar-actions">
            <button type="button" className="topbar-button" onClick={toggleTheme}>
              {theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />}
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
            {user ? (
              <>
                <span className="topbar-user" title={user.username}>
                  Hi, {user.username}
                </span>
                <button type="button" className="topbar-button" onClick={logout}>
                  Log out
                </button>
              </>
            ) : (
              <Link to="/login" className="topbar-button">
                Log in
              </Link>
            )}
          </div>
        </div>
      </div>
      <div className="container mainbar">
        {pathname === '/' ? (
          <h1 className="brand-heading">
            <Link to="/" className="brand">
              <BrandMark />
              <span className="brand-name">ShopMini</span>
              <span className="sr-only"> online store</span>
            </Link>
          </h1>
        ) : (
          <Link to="/" className="brand">
            <BrandMark />
            <span className="brand-name">ShopMini</span>
          </Link>
        )}
        <form className="search" role="search" onSubmit={handleSearch}>
          <label htmlFor="site-search" className="sr-only">
            Search products
          </label>
          <SearchIcon size={18} />
          <input key={query} id="site-search" name="q" type="search" placeholder="Search products" defaultValue={query} />
          <button type="submit" className="search-button">
            Search
          </button>
        </form>
        <Link to="/cart" className="cart-button" aria-label={`Cart, ${count} items`}>
          <CartIcon size={24} />
          {count > 0 && <span className="badge">{count > 99 ? '99+' : count}</span>}
        </Link>
      </div>
    </header>
  )
}
