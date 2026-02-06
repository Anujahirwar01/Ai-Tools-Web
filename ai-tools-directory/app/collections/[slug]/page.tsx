import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getAllTools } from '@/lib/tools'
import { ToolCard } from '@/components/ToolCard'
import { Tool } from '@/types/tool'

const collections = {
  'top-rated': {
    title: 'Top Rated AI Tools',
    description: 'The highest-rated AI tools based on user reviews and ratings',
    icon: '⭐',
    filter: (tools: Tool[]) => tools.filter(t => t.rating >= 4.5).sort((a, b) => b.rating - a.rating),
  },
  'free-tools': {
    title: 'Free AI Tools',
    description: 'Powerful AI tools available for free or with generous free tiers',
    icon: '🆓',
    filter: (tools: Tool[]) => tools.filter(t => t.pricing.toLowerCase().includes('free')),
  },
  'most-popular': {
    title: 'Most Popular AI Tools',
    description: 'AI tools with the largest user bases and community adoption',
    icon: '🔥',
    filter: (tools: Tool[]) =>
      tools.sort((a, b) => {
        const aUsers = parseInt(a.users.replace(/[MK+]/g, ''))
        const bUsers = parseInt(b.users.replace(/[MK+]/g, ''))
        return bUsers - aUsers
      }).slice(0, 20),
  },
  'newest': {
    title: 'Newest AI Tools',
    description: 'Recently launched AI tools and latest innovations',
    icon: '🆕',
    filter: (tools: Tool[]) => tools.sort((a, b) => b.releaseYear - a.releaseYear).slice(0, 20),
  },
}

export async function generateStaticParams() {
  return Object.keys(collections).map(slug => ({ slug }))
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const collection = collections[slug as keyof typeof collections]

  if (!collection) {
    return {
      title: 'Collection Not Found',
    }
  }

  return {
    title: `${collection.title} | AI Tools Hub`,
    description: collection.description,
  }
}

export default async function CollectionPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const collection = collections[slug as keyof typeof collections]

  if (!collection) {
    return <div>Collection not found</div>
  }

  const allTools = getAllTools()
  const filteredTools = collection.filter(allTools)

  return (
    <div className="min-h-screen bg-background">
      {/* Back Navigation */}
      <div className="border-b border-border/40">
        <div className="container mx-auto px-4 py-4">
          <Link
            href="/"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to home
          </Link>
        </div>
      </div>

      {/* Header */}
      <div className="border-b border-border/40 bg-gradient-to-br from-primary-500/5 to-accent-500/5">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 text-4xl ring-1 ring-primary-500/20">
              {collection.icon}
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              {collection.title}
            </h1>
            <p className="text-lg text-muted-foreground">
              {collection.description}
            </p>
            <div className="mt-6 inline-flex items-center rounded-full bg-primary-500/10 px-4 py-2 text-sm font-medium text-primary-500">
              {filteredTools.length} tools in this collection
            </div>
          </div>
        </div>
      </div>

      {/* Tools Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool, index) => (
            <div
              key={tool.id}
              className="animate-scale-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ToolCard tool={tool} />
            </div>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">No tools found</h3>
            <p className="text-muted-foreground">
              Check back later for updates to this collection
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
