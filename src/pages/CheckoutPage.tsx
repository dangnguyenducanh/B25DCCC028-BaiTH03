import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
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
      <section className="page frame" aria-labelledby="success-title">
        <div className="success enter" role="status">
          <h1 id="success-title">Đặt hàng thành công</h1>
          <p>
            Cảm ơn {user?.username}. Đơn gồm {placed.count} món, tổng {formatPrice(placed.total)}. Giỏ hàng đã được làm
            trống.
          </p>
          <Link to="/" className="btn btn-inverse">
            Tiếp tục mua sắm
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="page frame enter" aria-labelledby="checkout-title">
      <h1 id="checkout-title">Thanh toán</h1>
      {items.length === 0 ? (
        <div className="empty">
          <p>Giỏ hàng đang trống, chưa có gì để thanh toán.</p>
          <Link to="/" className="btn btn-primary">
            Xem sản phẩm
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <table className="order-table">
            <caption className="sr-only">Các món trong đơn</caption>
            <thead>
              <tr>
                <th scope="col">Sản phẩm</th>
                <th scope="col" className="num">
                  Số lượng
                </th>
                <th scope="col" className="num">
                  Thành tiền
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td className="num">{item.quantity}</td>
                  <td className="num">{formatPrice(lineTotal(item))}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <aside className="summary" aria-labelledby="checkout-summary-title">
            <h2 id="checkout-summary-title">Giao cho {user?.username}</h2>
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
            <button type="button" className="btn btn-primary btn-block" onClick={placeOrder}>
              Đặt hàng
            </button>
            <Link to="/cart" className="text-button">
              Sửa giỏ hàng
            </Link>
          </aside>
        </div>
      )}
    </section>
  )
}
