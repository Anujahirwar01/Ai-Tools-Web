export interface Tool {
  id: string
  name: string
  slug: string
  category: string
  description: string
  longDescription: string
  pricing: string
  logo: string
  url: string
  features: string[]
  tags: string[]
  rating: number
  users: string
  releaseYear: number
  company: string
}

export interface FilterOptions {
  categories: string[]
  priceRanges: string[]
  ratings: number[]
}
