import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { CartIcon, ChevronLeftIcon } from '../components/Icons'
import ProductCard, { Rating } from '../components/ProductCard'
import Spinner from '../components/Spinner'
import { addToCart, selectQuantityInCart } from '../features/cart/cartSlice'
import { categoryOf } from '../features/products/categories'
import {
  fetchProducts,
  selectProductById,
  selectProducts,
  selectProductsError,
  selectProductsStatus,
} from '../features/products/productsSlice'
import { formatPrice } from '../utils/format'

export default function ProductDetailPage() {
  const { id } = useParams()
  const productId = Number(id)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const product = useAppSelector((state) => selectProductById(state, productId))
  const products = useAppSelector(selectProducts)
  const status = useAppSelector(selectProductsStatus)
  const error = useAppSelector(selectProductsError)
  const inCart = useAppSelector((state) => selectQuantityInCart(state, productId))

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  if (!product) {
    return (
      <div className="container page">
        {status === 'failed' ? (
          <div className="card notice" role="alert">
            <h1>Could not load this product</h1>
            <p>{error}</p>
            <button type="button" className="btn btn-primary" onClick={() => dispatch(fetchProducts())}>
              Try again
            </button>
          </div>
        ) : status === 'succeeded' ? (
          <div className="card notice">
            <h1>Product not found</h1>
            <p>There is no product with id “{id}”.</p>
            <Link to="/" className="btn btn-primary">
              Back to the shop
            </Link>
          </div>
        ) : (
          <Spinner label="Loading product…" />
        )}
      </div>
    )
  }

  const category = categoryOf(product.category)
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4)
  const categoryLink = `/?category=${category.slug}#for-you`

  const buyNow = () => {
    dispatch(addToCart(product))
    navigate('/cart')
  }

  return (
    <div className="container page detail-page" key={product.id}>
      <div className="appbar">
        <Link to="/" className="round-button" aria-label="Back to the shop">
          <ChevronLeftIcon />
        </Link>
        <span>Product details</span>
      </div>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to={categoryLink}>{category.label}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.title}</span>
      </nav>

      <div className="detail-layout">
        <div className="card detail-media well">
          <img src={product.image} alt={product.title} width={560} height={560} />
        </div>

        <div className="detail-info">
          <div className="card detail-main">
            <h1 className="detail-title">{product.title}</h1>
            <Rating product={product} />
            <p className="detail-price">{formatPrice(product.price)}</p>
            <div className="detail-actions">
              <button type="button" className="btn btn-outline" onClick={() => dispatch(addToCart(product))}>
                <CartIcon size={20} />
                Add to cart
              </button>
              <button type="button" className="btn btn-primary" onClick={buyNow}>
                Buy now
              </button>
            </div>
            {inCart > 0 && (
              <p className="in-cart-note">
                {inCart} in your cart · <Link to="/cart">View cart</Link>
              </p>
            )}
          </div>

          <div className="card seller">
            <span className="seller-thumb well">
              <img src={product.image} alt="" width={48} height={48} />
            </span>
            <div className="seller-text">
              <strong>ShopMini {category.label}</strong>
              <span className="muted">{products.filter((item) => item.category === product.category).length} products</span>
            </div>
            <Link to={categoryLink} className="btn btn-soft btn-small">
              View all
            </Link>
          </div>

          <div className="card detail-desc">
            <h2>Description</h2>
            <p>{product.description}</p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="related" aria-labelledby="related-title">
          <h2 id="related-title" className="section-title">
            More in {category.label}
          </h2>
          <div className="grid">
            {related.map((item, index) => (
              <ProductCard key={item.id} product={item} index={index} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
