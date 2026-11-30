import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import ProductCard from '../components/ProductCard'
import Spinner from '../components/Spinner'
import { addToCart, selectQuantityInCart } from '../features/cart/cartSlice'
import { aisleOf } from '../features/products/aisles'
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
      <section className="page frame">
        {status === 'failed' ? (
          <div className="notice" role="alert">
            <h1>Không tải được sản phẩm</h1>
            <p>{error}</p>
            <button type="button" className="btn btn-primary" onClick={() => dispatch(fetchProducts())}>
              Thử lại
            </button>
          </div>
        ) : status === 'succeeded' ? (
          <div className="notice">
            <h1>Không có sản phẩm này</h1>
            <p>Mã sản phẩm “{id}” không tồn tại trong cửa hàng.</p>
            <Link to="/" className="btn btn-primary">
              Về cửa hàng
            </Link>
          </div>
        ) : (
          <Spinner label="Đang tải sản phẩm…" />
        )}
      </section>
    )
  }

  const aisle = aisleOf(product.category)
  const siblings = products.filter((item) => item.category === product.category && item.id !== product.id)

  return (
    <article className="detail frame" key={product.id}>
      <Link to="/" className="back-link">
        ← Tất cả sản phẩm
      </Link>
      <div className="detail-grid">
        <div className="disc-wrap">
          <div className={`disc tile--${aisle.slug}`} />
          <img src={product.image} alt={product.title} width={600} height={600} />
        </div>
        <div className="detail-body enter">
          <h1 className={product.title.length > 40 ? 'is-long' : undefined}>{product.title}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-desc">{product.description}</p>
          <p className="detail-aisle">
            <span className={`swatch swatch--${aisle.slug}`} aria-hidden="true" />
            Gian hàng <Link to={`/?aisle=${aisle.slug}#catalogue`}>{aisle.label}</Link>
          </p>
          <div className="detail-actions">
            <button type="button" className="btn btn-primary" onClick={() => dispatch(addToCart(product))}>
              Thêm vào giỏ
            </button>
            {inCart > 0 && (
              <Link to="/cart" className="text-link">
                Đã có {inCart} trong giỏ, xem giỏ hàng
              </Link>
            )}
          </div>
        </div>
      </div>
      {siblings.length > 0 && (
        <section className="siblings" aria-labelledby="siblings-title">
          <h2 id="siblings-title">Cùng gian hàng {aisle.label.toLowerCase()}</h2>
          <div className="grid">
            {siblings.slice(0, 4).map((item, index) => (
              <ProductCard key={item.id} product={item} index={index} />
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
