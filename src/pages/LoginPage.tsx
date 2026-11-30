import { useState, type FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { BrandMark } from '../components/Header'
import { useAuth } from '../contexts/AuthContext'

export default function LoginPage() {
  const { user, login } = useAuth()
  const location = useLocation()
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
      setError(username.trim() ? 'Wrong password. The demo password is 123456.' : 'Please enter a username.')
    }
  }

  return (
    <div className="container page auth-page">
      <div className="card auth-card">
        <BrandMark />
        <h1>Log in to ShopMini</h1>
        <p className="muted">
          {from === '/checkout'
            ? 'Log in to check out. You will go straight back to checkout.'
            : 'Use any username with the demo password 123456.'}
        </p>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
          <label htmlFor="password">Password</label>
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
            Log in
          </button>
        </form>
      </div>
    </div>
  )
}
