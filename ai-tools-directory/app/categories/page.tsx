import { Layers } from 'lucide-react'
import { getCategories } from '@/lib/tools'
import { CategoryCard } from '@/components/CategoryCard'

export const metadata = {
  title: 'Browse AI Tools by Category | AI Tools Hub',
  description: 'Explore AI tools organized by category including image generation, code assistants, content writing, and more.',
}

export default function CategoriesPage() {
  const categories = getCategories()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/40 bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center text-primary-500">
              <Layers className="mr-2 h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-wider">Categories</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Browse by Category
            </h1>
            <p className="text-lg text-muted-foreground">
              Explore {categories.length} categories of AI tools, from image generation to code assistants
            </p>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={category}
              className="animate-scale-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <CategoryCard category={category} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
