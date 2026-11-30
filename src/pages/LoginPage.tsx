import { useState, type FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAppSelector } from '../app/hooks'
import { useAuth } from '../contexts/AuthContext'
import { AISLES, aisleOf } from '../features/products/aisles'
import { selectProducts } from '../features/products/productsSlice'

export default function LoginPage() {
  const { user, login } = useAuth()
  const location = useLocation()
  const products = useAppSelector(selectProducts)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const from = (location.state as { from?: string } | null)?.from ?? '/'

  if (user) {
    return <Navigate to={from} replace />
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!login(username, password)) {
      setError(username.trim() ? 'Mật khẩu chưa đúng. Mật khẩu thử nghiệm là 123456.' : 'Hãy nhập tên đăng nhập.')
    }
  }

  return (
    <section className="page frame auth" aria-labelledby="login-title">
      <div className="auth-form enter">
        <h1 id="login-title">Đăng nhập</h1>
        <p className="auth-lead">
          {from === '/checkout'
            ? 'Đăng nhập để thanh toán, xong sẽ quay lại trang thanh toán.'
            : 'Dùng tên bất kỳ cùng mật khẩu thử nghiệm 123456.'}
        </p>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="username">Tên đăng nhập</label>
          <input
            id="username"
            name="username"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
          <label htmlFor="password">Mật khẩu</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="btn btn-primary btn-block">
            Đăng nhập
          </button>
        </form>
      </div>
      <div className="auth-tiles" aria-hidden="true">
        {AISLES.map((aisle) => {
          const sample = products.find((product) => aisleOf(product.category).slug === aisle.slug)
          return (
            <div className={`auth-tile tile--${aisle.slug}`} key={aisle.slug}>
              {sample && <img src={sample.image} alt="" width={200} height={200} />}
            </div>
          )
        })}
      </div>
    </section>
  )
}
