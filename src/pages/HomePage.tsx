import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import HeroBanner from '../components/HeroBanner'
import { GridIcon, StarIcon } from '../components/Icons'
import ProductCard from '../components/ProductCard'
import Spinner from '../components/Spinner'
import { CATEGORIES, categoryOf } from '../features/products/categories'
import { fetchProducts, selectProducts, selectProductsError, selectProductsStatus } from '../features/products/productsSlice'

export default function HomePage() {
  const dispatch = useAppDispatch()
  const products = useAppSelector(selectProducts)
  const status = useAppSelector(selectProductsStatus)
  const error = useAppSelector(selectProductsError)
  const [searchParams, setSearchParams] = useSearchParams()
  const active = searchParams.get('category') ?? 'all'
  const query = (searchParams.get('q') ?? '').trim()

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  const inCategory = (slug: string) => products.filter((product) => categoryOf(product.category).slug === slug)
  const shown = products.filter(
    (product) =>
      (active === 'all' || categoryOf(product.category).slug === active) &&
      product.title.toLowerCase().includes(query.toLowerCase()),
  )
  const topRated = products
    .filter((product) => (product.rating?.rate ?? 0) >= 4.5)
    .sort((a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0))
  const activeLabel = CATEGORIES.find((category) => category.slug === active)?.label

  const choose = (slug: string) => {
    const next = new URLSearchParams(searchParams)
    if (slug === 'all') {
      next.delete('category')
    } else {
      next.set('category', slug)
    }
    setSearchParams(next, { preventScrollReset: true })
  }

  const clearSearch = () => {
    const next = new URLSearchParams(searchParams)
    next.delete('q')
    setSearchParams(next, { preventScrollReset: true })
  }

  const heading = query ? `Results for “${query}”` : (activeLabel ?? 'Recommended for you')

  return (
    <div className="container home">
      <HeroBanner products={products} />

      <section className="card categories" aria-labelledby="categories-title">
        <h2 id="categories-title" className="section-title">
          Categories
        </h2>
        <div className="category-row" role="group" aria-label="Filter by category">
          <button type="button" className="category-chip" aria-pressed={active === 'all'} onClick={() => choose('all')}>
            <span className="category-icon">
              <GridIcon size={26} />
            </span>
            <span className="category-label">All</span>
            <span className="category-count">{products.length}</span>
          </button>
          {CATEGORIES.map((category) => {
            const items = inCategory(category.slug)
            return (
              <button
                type="button"
                key={category.slug}
                className="category-chip"
                aria-pressed={active === category.slug}
                onClick={() => choose(category.slug)}
              >
                <span className="category-icon well">
                  {items[0] && <img src={items[0].image} alt="" width={64} height={64} />}
                </span>
                <span className="category-label">{category.label}</span>
                <span className="category-count">{items.length}</span>
              </button>
            )
          })}
        </div>
      </section>

      {topRated.length > 0 && (
        <section className="card rail-section" aria-labelledby="top-title">
          <div className="rail-head">
            <h2 id="top-title" className="rail-title">
              <StarIcon size={20} />
              Top rated
            </h2>
            <span className="muted">Rated 4.5 and up by Fake Store shoppers</span>
          </div>
          <div className="rail">
            {topRated.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      <section id="for-you" className="for-you" aria-labelledby="for-you-title">
        <div className="for-you-head">
          <h2 id="for-you-title" className="section-title">
            {heading}
          </h2>
          {status === 'succeeded' && (
            <span className="muted">
              {shown.length} {shown.length === 1 ? 'item' : 'items'}
              {query && (
                <>
                  {' · '}
                  <button type="button" className="link-button" onClick={clearSearch}>
                    Clear search
                  </button>
                </>
              )}
            </span>
          )}
        </div>

        {status === 'failed' ? (
          <div className="card notice" role="alert">
            <p>Could not load products: {error}</p>
            <button type="button" className="btn btn-primary" onClick={() => dispatch(fetchProducts())}>
              Try again
            </button>
          </div>
        ) : status === 'succeeded' ? (
          shown.length > 0 ? (
            <div className="grid" key={`${active}-${query}`}>
              {shown.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <div className="card notice">
              <p>No products match that search.</p>
              <Link to="/#for-you" className="btn btn-primary">
                Show all products
              </Link>
            </div>
          )
        ) : (
          <Spinner label="Loading products…" />
        )}
      </section>
    </div>
  )
}
