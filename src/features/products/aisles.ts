export const AISLES = [
  { category: "men's clothing", slug: 'men', label: 'Thời trang nam' },
  { category: "women's clothing", slug: 'women', label: 'Thời trang nữ' },
  { category: 'jewelery', slug: 'jewelery', label: 'Trang sức' },
  { category: 'electronics', slug: 'electronics', label: 'Điện tử' },
] as const

export interface Aisle {
  category: string
  slug: string
  label: string
}

export function aisleOf(category: string): Aisle {
  return AISLES.find((aisle) => aisle.category === category) ?? { category, slug: 'other', label: category }
}
