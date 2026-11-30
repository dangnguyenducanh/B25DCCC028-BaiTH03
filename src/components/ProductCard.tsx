import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { addToCart, selectQuantityInCart } from '../features/cart/cartSlice'
import { categoryOf } from '../features/products/categories'
import type { Product } from '../types'
import { formatPrice } from '../utils/format'
import { CartIcon, StarIcon } from './Icons'

export function Rating({ product }: { product: Product }) {
  if (!product.rating) return null
  return (
    <span className="rating">
      <StarIcon />
      <span className="rating-rate">{product.rating.rate.toFixed(1)}</span>
      <span className="rating-count">({product.rating.count})</span>
    </span>
  )
}

interface ProductCardProps {
  product: Product
  index?: number
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const dispatch = useAppDispatch()
  const inCart = useAppSelector((state) => selectQuantityInCart(state, product.id))
  const category = categoryOf(product.category)

  return (
    <article className="card product-card" style={{ animationDelay: `${Math.min(index, 11) * 50}ms` }}>
      <Link to={`/products/${product.id}`} className="product-media well" tabIndex={-1} aria-hidden="true">
        <img src={product.image} alt="" width={320} height={320} loading="lazy" />
      </Link>
      <div className="product-body">
        <span className="product-category">{category.label}</span>
        <h3 className="product-title">
          <Link to={`/products/${product.id}`}>{product.title}</Link>
        </h3>
        <Rating product={product} />
        <div className="product-foot">
          <span className="price">{formatPrice(product.price)}</span>
          <button
            type="button"
            className="add-button"
            onClick={() => dispatch(addToCart(product))}
            aria-label={`Add ${product.title} to cart${inCart > 0 ? `, ${inCart} in cart` : ''}`}
            title="Add to cart"
          >
            <CartIcon size={18} />
            {inCart > 0 && <span className="add-count">{inCart}</span>}
          </button>
        </div>
      </div>
    </article>
  )
}
