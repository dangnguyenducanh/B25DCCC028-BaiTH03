import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { CheckIcon } from '../components/Icons'
import { useAuth } from '../contexts/AuthContext'
import { clearCart, lineTotal, selectCartCount, selectCartItems, selectCartTotal } from '../features/cart/cartSlice'
import { formatPrice } from '../utils/format'

interface PlacedOrder {
  count: number
  total: number
}

export default function CheckoutPage() {
  const dispatch = useAppDispatch()
  const { user } = useAuth()
  const items = useAppSelector(selectCartItems)
  const count = useAppSelector(selectCartCount)
  const total = useAppSelector(selectCartTotal)
  const [placed, setPlaced] = useState<PlacedOrder | null>(null)

  const placeOrder = () => {
    setPlaced({ count, total })
    dispatch(clearCart())
  }

  if (placed) {
    return (
      <div className="container page">
        <div className="card success" role="status">
          <span className="success-icon">
            <CheckIcon size={32} />
          </span>
          <h1>Order placed</h1>
          <p>
            Thanks, {user?.username}. Your order of {placed.count} {placed.count === 1 ? 'item' : 'items'} comes to{' '}
            <strong>{formatPrice(placed.total)}</strong>. Your cart is now empty.
          </p>
          <Link to="/" className="btn btn-primary">
            Continue shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container page checkout-page">
      <div className="page-head">
        <h1>Checkout</h1>
      </div>
      {items.length === 0 ? (
        <div className="card empty">
          <h2>Nothing to check out</h2>
          <p className="muted">Your cart is empty.</p>
          <Link to="/" className="btn btn-primary">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-groups">
            <section className="card ship-to" aria-labelledby="ship-title">
              <h2 id="ship-title">Ordering as</h2>
              <p>
                <strong>{user?.username}</strong>
              </p>
            </section>
            <section className="card cart-group" aria-labelledby="items-title">
              <header className="group-head">
                <h2 id="items-title">Items</h2>
                <Link to="/cart" className="link-button">
                  Edit cart
                </Link>
              </header>
              <ul>
                {items.map((item) => (
                  <li className="cart-item is-compact" key={item.id}>
                    <span className="item-thumb well">
                      <img src={item.image} alt="" width={64} height={64} />
                    </span>
                    <div className="item-info">
                      <span className="item-title">{item.title}</span>
                      <span className="muted">Qty {item.quantity}</span>
                    </div>
                    <span className="price">{formatPrice(lineTotal(item))}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="card summary" aria-labelledby="checkout-summary-title">
            <h2 id="checkout-summary-title">Order summary</h2>
            <div className="summary-row">
              <span>Items</span>
              <span>{count}</span>
            </div>
            <div className="summary-row summary-total">
              <span>Total payment</span>
              <span className="price">{formatPrice(total)}</span>
            </div>
            <button type="button" className="btn btn-primary btn-block" onClick={placeOrder}>
              Place order
            </button>
          </aside>
        </div>
      )}
    </div>
  )
}
