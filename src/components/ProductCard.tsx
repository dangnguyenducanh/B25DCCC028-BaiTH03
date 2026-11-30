import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { addToCart, selectQuantityInCart } from '../features/cart/cartSlice'
import { aisleOf } from '../features/products/aisles'
import type { Product } from '../types'
import { formatPrice } from '../utils/format'

interface ProductCardProps {
  product: Product
  index: number
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const dispatch = useAppDispatch()
  const inCart = useAppSelector((state) => selectQuantityInCart(state, product.id))
  const aisle = aisleOf(product.category)

  return (
    <article className="card" style={{ animationDelay: `${Math.min(index, 11) * 60}ms` }}>
      <Link to={`/products/${product.id}`} className="card-link">
        <div className={`tile tile--${aisle.slug}`}>
          <img src={product.image} alt={product.title} width={400} height={400} loading="lazy" />
        </div>
        <h3 className="card-title">{product.title}</h3>
      </Link>
      <div className="card-meta">
        <span className="aisle-tag">
          <span className={`swatch swatch--${aisle.slug}`} aria-hidden="true" />
          {aisle.label}
        </span>
        <span className="price">{formatPrice(product.price)}</span>
      </div>
      <button type="button" className="btn btn-quiet btn-block" onClick={() => dispatch(addToCart(product))}>
        {inCart > 0 ? `Thêm nữa · ${inCart} trong giỏ` : 'Thêm vào giỏ'}
      </button>
    </article>
  )
}
