import Link from 'next/link'
import { ArrowRight, Sparkles, TrendingUp, Zap, Star, Search } from 'lucide-react'
import { getFeaturedTools, getCategories } from '@/lib/tools'
import { ToolCard } from '@/components/ToolCard'
import { CategoryCard } from '@/components/CategoryCard'

export default function Home() {
  const featuredTools = getFeaturedTools()
  const categories = getCategories()

  return (
    <div className="flex flex-col">
      <section style={{ padding: '5rem 1rem', backgroundColor: 'var(--background)' }}>
        <div style={{ maxWidth: '64rem', margin: '0 auto', textAlign: 'center' }}>
          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.75rem)',
              fontFamily: 'var(--font-display), system-ui, -apple-system, arial',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              color: 'var(--foreground)',
              marginBottom: '1.5rem',
            }}
          >
            Discover AI Tools
          </h1>

          <div className="mb-6 inline-flex items-center rounded-full bg-primary-500/10 px-4 py-2 text-sm font-medium text-primary-500 ring-1 ring-primary-500/20">
            <Sparkles className="mr-2 h-4 w-4" aria-hidden="true" />
            50+ AI Tools Curated for You
          </div>

          <p className="mb-10 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Your comprehensive directory of cutting-edge AI tools for image generation,
            content creation, coding, and more. Find the perfect AI tool for every task.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/tools"
              prefetch={true}
              className="group inline-flex items-center justify-center rounded-lg bg-primary-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-primary-600"
            >
              Explore All Tools
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/categories"
              prefetch={true}
              className="inline-flex items-center justify-center rounded-lg border-2 border-primary-500/20 bg-background px-8 py-3 text-sm font-semibold transition-all hover:border-primary-500/40 hover:bg-primary-500/5"
            >
              Browse Categories
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text">50+</div>
              <div className="mt-1 text-sm text-muted-foreground">AI Tools</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text">15+</div>
              <div className="mt-1 text-sm text-muted-foreground">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text">200M+</div>
              <div className="mt-1 text-sm text-muted-foreground">Total Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text">4.6★</div>
              <div className="mt-1 text-sm text-muted-foreground">Avg Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tools */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <div className="mb-2 inline-flex items-center text-primary-500">
                <Star className="mr-2 h-5 w-5" />
                <span className="text-sm font-semibold uppercase tracking-wider">Featured</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold">
                Top-Rated AI Tools
              </h2>
              <p className="mt-2 text-muted-foreground">
                Handpicked tools with the highest ratings and user satisfaction
              </p>
            </div>
            <Link
              href="/collections/top-rated"
              prefetch={true}
              className="hidden md:inline-flex items-center text-sm font-medium text-primary-500 hover:text-primary-600 transition-colors"
            >
              View all
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              href="/collections/top-rated"
              prefetch={true}
              className="inline-flex items-center text-sm font-medium text-primary-500 hover:text-primary-600 transition-colors"
            >
              View all top-rated tools
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="mb-2 inline-flex items-center text-primary-500">
              <Zap className="mr-2 h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-wider">Categories</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              Explore by Category
            </h2>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
              Find the perfect AI tool for your specific needs across various categories
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((category) => (
              <CategoryCard key={category} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-500 to-primary-700 py-20">
        <div className="absolute inset-0 bg-grid-white/10"></div>
        <div className="container relative mx-auto px-4 text-center">
          <div className="mx-auto max-w-3xl">
            <TrendingUp className="mx-auto h-12 w-12 text-white/80 mb-6" />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Ready to Supercharge Your Workflow?
            </h2>
            <p className="text-lg text-white/90 mb-8">
              Join thousands of professionals discovering the best AI tools to boost productivity and creativity.
            </p>
            <Link
              href="/tools"
              prefetch={true}
              className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 text-sm font-semibold text-primary-600 shadow-lg transition-all hover:shadow-xl"
            >
              <Search className="mr-2 h-5 w-5" />
              Start Exploring Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
