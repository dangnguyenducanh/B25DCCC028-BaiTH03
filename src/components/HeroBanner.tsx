import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORIES, categoryOf } from '../features/products/categories'
import type { Product } from '../types'
import { formatPrice } from '../utils/format'
import { ChevronLeftIcon, ChevronRightIcon } from './Icons'

const ROTATE_MS = 5000

export default function HeroBanner({ products }: { products: Product[] }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const slides = CATEGORIES.flatMap((category) => {
    const product = products.find((item) => categoryOf(item.category).slug === category.slug)
    return product ? [{ category, product }] : []
  })
  const total = slides.length
  const current = total > 0 ? index % total : 0

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (paused || reduced || total < 2) return
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % total), ROTATE_MS)
    return () => window.clearInterval(timer)
  }, [paused, total])

  if (total === 0) {
    return (
      <section className="banner" aria-label="Featured products">
        <div className="slide">
          <div className="slide-copy">
            <p className="slide-title">Four categories, one cart</p>
            <p className="slide-sub">Loading this week’s picks…</p>
          </div>
        </div>
      </section>
    )
  }

  const go = (next: number) => setIndex((next + total) % total)

  return (
    <section
      className="banner"
      aria-roledescription="carousel"
      aria-label="Featured products"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="banner-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {slides.map(({ category, product }, position) => (
          <div
            className="slide"
            key={category.slug}
            role="group"
            aria-roledescription="slide"
            aria-label={`${position + 1} of ${total}`}
            inert={position !== current}
          >
            <div className="slide-copy">
              <p className="slide-title">{category.slogan}</p>
              <p className="slide-sub">
                {product.title} · <strong>{formatPrice(product.price)}</strong>
              </p>
              <Link to={`/products/${product.id}`} className="btn btn-light">
                Shop now
              </Link>
            </div>
            <div className="slide-media">
              <span className="slide-disc" />
              <img src={product.image} alt={product.title} width={360} height={360} />
            </div>
          </div>
        ))}
      </div>
      <button type="button" className="banner-arrow is-prev" onClick={() => go(current - 1)} aria-label="Previous slide">
        <ChevronLeftIcon />
      </button>
      <button type="button" className="banner-arrow is-next" onClick={() => go(current + 1)} aria-label="Next slide">
        <ChevronRightIcon />
      </button>
      <div className="banner-dots">
        {slides.map(({ category }, position) => (
          <button
            type="button"
            key={category.slug}
            className="dot"
            aria-label={`Show slide ${position + 1}: ${category.label}`}
            aria-current={position === current}
            onClick={() => go(position)}
          />
        ))}
      </div>
    </section>
  )
}
