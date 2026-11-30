import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import {
  clearCart,
  lineTotal,
  removeFromCart,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
  updateQuantity,
} from '../features/cart/cartSlice'
import { aisleOf } from '../features/products/aisles'
import { formatPrice } from '../utils/format'

export default function CartPage() {
  const dispatch = useAppDispatch()
  const items = useAppSelector(selectCartItems)
  const count = useAppSelector(selectCartCount)
  const total = useAppSelector(selectCartTotal)

  return (
    <section className="page frame enter" aria-labelledby="cart-title">
      <h1 id="cart-title">Giỏ hàng</h1>
      {items.length === 0 ? (
        <div className="empty">
          <p>Giỏ hàng đang trống. Chọn vài món ở cửa hàng rồi quay lại đây.</p>
          <Link to="/" className="btn btn-primary">
            Xem sản phẩm
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <ul className="cart-list">
            {items.map((item) => {
              const aisle = aisleOf(item.category)
              return (
                <li className="cart-row" key={item.id}>
                  <span className={`cart-thumb tile--${aisle.slug}`}>
                    <img src={item.image} alt="" width={96} height={96} />
                  </span>
                  <div className="cart-info">
                    <Link to={`/products/${item.id}`} className="cart-title">
                      {item.title}
                    </Link>
                    <span className="cart-sub">
                      {aisle.label} · {formatPrice(item.price)} một món
                    </span>
                  </div>
                  <div className="cart-controls">
                    <div className="stepper" role="group" aria-label={`Số lượng ${item.title}`}>
                      <button
                        type="button"
                        aria-label="Bớt một"
                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                      >
                        −
                      </button>
                      <output aria-live="polite">{item.quantity}</output>
                      <button
                        type="button"
                        aria-label="Thêm một"
                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                      >
                        +
                      </button>
                    </div>
                    <span className="price">{formatPrice(lineTotal(item))}</span>
                    <button type="button" className="text-button" onClick={() => dispatch(removeFromCart(item.id))}>
                      Xóa
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
          <aside className="summary" aria-labelledby="summary-title">
            <h2 id="summary-title">Tóm tắt đơn</h2>
            <dl>
              <div>
                <dt>Số món</dt>
                <dd>{count}</dd>
              </div>
              <div className="summary-total">
                <dt>Tổng tiền</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>
            <Link to="/checkout" className="btn btn-primary btn-block">
              Thanh toán
            </Link>
            <button type="button" className="text-button" onClick={() => dispatch(clearCart())}>
              Xóa cả giỏ hàng
            </button>
          </aside>
        </div>
      )}
    </section>
  )
}
