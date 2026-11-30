import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { CartIcon, TrashIcon } from '../components/Icons'
import {
  clearCart,
  lineTotal,
  removeFromCart,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
  updateQuantity,
} from '../features/cart/cartSlice'
import { CATEGORIES, categoryOf } from '../features/products/categories'
import { formatPrice } from '../utils/format'

export default function CartPage() {
  const dispatch = useAppDispatch()
  const items = useAppSelector(selectCartItems)
  const count = useAppSelector(selectCartCount)
  const total = useAppSelector(selectCartTotal)

  const order = [...CATEGORIES.map((category) => category.slug), 'other']
  const groups = order
    .map((slug) => items.filter((item) => categoryOf(item.category).slug === slug))
    .filter((group) => group.length > 0)

  return (
    <div className="container page cart-page">
      <div className="page-head">
        <h1>Shopping cart</h1>
        {items.length > 0 && (
          <button type="button" className="link-button" onClick={() => dispatch(clearCart())}>
            Clear cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="card empty">
          <span className="empty-icon">
            <CartIcon size={32} />
          </span>
          <h2>Your cart is empty</h2>
          <p className="muted">Pick a few things from the shop and they will show up here.</p>
          <Link to="/" className="btn btn-primary">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-groups">
            {groups.map((group) => {
              const category = categoryOf(group[0].category)
              return (
                <section className="card cart-group" key={category.slug} aria-label={category.label}>
                  <header className="group-head">
                    <h2>{category.label}</h2>
                    <Link to={`/?category=${category.slug}#for-you`} className="link-button">
                      Shop more
                    </Link>
                  </header>
                  <ul>
                    {group.map((item) => (
                      <li className="cart-item" key={item.id}>
                        <Link to={`/products/${item.id}`} className="item-thumb well" tabIndex={-1} aria-hidden="true">
                          <img src={item.image} alt="" width={88} height={88} />
                        </Link>
                        <div className="item-info">
                          <Link to={`/products/${item.id}`} className="item-title">
                            {item.title}
                          </Link>
                          <span className="price">{formatPrice(lineTotal(item))}</span>
                          {item.quantity > 1 && <span className="muted item-each">{formatPrice(item.price)} each</span>}
                        </div>
                        <div className="item-actions">
                          <button
                            type="button"
                            className="icon-button"
                            onClick={() => dispatch(removeFromCart(item.id))}
                            aria-label={`Remove ${item.title}`}
                          >
                            <TrashIcon size={18} />
                          </button>
                          <div className="stepper" role="group" aria-label={`Quantity of ${item.title}`}>
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                            >
                              −
                            </button>
                            <output aria-live="polite">{item.quantity}</output>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>

          <aside className="card summary" aria-labelledby="summary-title">
            <h2 id="summary-title">Order summary</h2>
            <div className="summary-row">
              <span>Items</span>
              <span>{count}</span>
            </div>
            <div className="summary-row summary-total">
              <span>Total payment</span>
              <span className="price">{formatPrice(total)}</span>
            </div>
            <Link to="/checkout" className="btn btn-primary btn-block">
              Checkout ({count})
            </Link>
          </aside>
        </div>
      )}
    </div>
  )
}
