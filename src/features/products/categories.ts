export const CATEGORIES = [
  { category: "men's clothing", slug: 'men', label: "Men's clothing", slogan: 'Fresh fits for him' },
  { category: "women's clothing", slug: 'women', label: "Women's clothing", slogan: 'New looks for her' },
  { category: 'jewelery', slug: 'jewelery', label: 'Jewelry', slogan: 'A little sparkle' },
  { category: 'electronics', slug: 'electronics', label: 'Electronics', slogan: 'Upgrade your setup' },
] as const

export interface Category {
  category: string
  slug: string
  label: string
  slogan: string
}

export function categoryOf(category: string): Category {
  return (
    CATEGORIES.find((item) => item.category === category) ?? {
      category,
      slug: 'other',
      label: category,
      slogan: 'Something new',
    }
  )
}
