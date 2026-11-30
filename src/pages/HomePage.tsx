import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import ProductCard from '../components/ProductCard'
import Spinner from '../components/Spinner'
import { AISLES, aisleOf } from '../features/products/aisles'
import { fetchProducts, selectProducts, selectProductsError, selectProductsStatus } from '../features/products/productsSlice'
import type { Product } from '../types'

const WALL_ROWS = 8
const WALL_TILES = 20

function SpecimenWall({ products }: { products: Product[] }) {
  return (
    <div className="wall-rows" aria-hidden="true">
      {Array.from({ length: WALL_ROWS }, (_, row) => (
        <div className="wall-row" key={row}>
          {Array.from({ length: WALL_TILES }, (_, col) => {
            const product = products.length > 0 ? products[(col + row * 7) % products.length] : null
            const slug = product ? aisleOf(product.category).slug : AISLES[(col + row) % AISLES.length].slug
            return (
              <div className={`wall-tile tile--${slug}`} key={col}>
                {product && <img src={product.image} alt="" width={120} height={120} />}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default function HomePage() {
  const dispatch = useAppDispatch()
  const products = useAppSelector(selectProducts)
  const status = useAppSelector(selectProductsStatus)
  const error = useAppSelector(selectProductsError)
  const [searchParams, setSearchParams] = useSearchParams()
  const active = searchParams.get('aisle') ?? 'all'

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  const countFor = (slug: string) => products.filter((product) => aisleOf(product.category).slug === slug).length
  const shown = active === 'all' ? products : products.filter((product) => aisleOf(product.category).slug === active)
  const activeLabel = AISLES.find((aisle) => aisle.slug === active)?.label ?? 'Tất cả sản phẩm'

  const choose = (slug: string) => {
    setSearchParams(slug === 'all' ? {} : { aisle: slug }, { preventScrollReset: true })
  }

  return (
    <>
      <section className="wall" aria-labelledby="hero-title">
        <SpecimenWall products={products} />
        <div className="wall-panel">
          <h1 id="hero-title">Bốn gian hàng, một giỏ.</h1>
          <p className="panel-lead">Quần áo, trang sức và đồ điện tử. Chọn món, bỏ vào giỏ, đặt hàng.</p>
          <a href="#catalogue" className="btn btn-primary">
            Xem sản phẩm
          </a>
          <ul className="panel-aisles">
            {AISLES.map((aisle) => (
              <li key={aisle.slug}>
                <Link to={`/?aisle=${aisle.slug}#catalogue`}>
                  <span className={`swatch swatch--${aisle.slug}`} aria-hidden="true" />
                  {aisle.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="catalogue" className="catalogue frame" aria-labelledby="catalogue-title">
        <div className="catalogue-head">
          <h2 id="catalogue-title">{activeLabel}</h2>
          <div className="filters" role="group" aria-label="Lọc theo gian hàng">
            <button type="button" className="filter" aria-pressed={active === 'all'} onClick={() => choose('all')}>
              Tất cả <span className="filter-count">{products.length}</span>
            </button>
            {AISLES.map((aisle) => (
              <button
                type="button"
                key={aisle.slug}
                className="filter"
                aria-pressed={active === aisle.slug}
                onClick={() => choose(aisle.slug)}
              >
                <span className={`swatch swatch--${aisle.slug}`} aria-hidden="true" />
                {aisle.label} <span className="filter-count">{countFor(aisle.slug)}</span>
              </button>
            ))}
          </div>
        </div>

        {status === 'failed' ? (
          <div className="notice" role="alert">
            <p>Không tải được sản phẩm: {error}</p>
            <button type="button" className="btn btn-primary" onClick={() => dispatch(fetchProducts())}>
              Thử lại
            </button>
          </div>
        ) : status === 'succeeded' ? (
          shown.length > 0 ? (
            <div className="grid" key={active}>
              {shown.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <p className="notice">Gian hàng này chưa có sản phẩm.</p>
          )
        ) : (
          <Spinner label="Đang tải sản phẩm…" />
        )}
      </section>
    </>
  )
}
