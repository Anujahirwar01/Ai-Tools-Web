import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { getCategories, getToolsByCategory } from '@/lib/tools'
import { ToolCard } from '@/components/ToolCard'

export async function generateStaticParams() {
  const categories = getCategories()
  return categories.map(category => ({
    slug: category.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-'),
  }))
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const categories = getCategories()
  const categoryName = categories.find(cat =>
    cat.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-') === slug
  ) || slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return {
    title: `${categoryName} AI Tools | AI Tools Hub`,
    description: `Discover the best ${categoryName} AI tools and software`,
  }
}

export default async function CategoryPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  // Properly reconstruct category name from slug
  // "audio-video-editing" should become "Audio/Video Editing"
  const categories = getCategories()
  const categoryName = categories.find(cat =>
    cat.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-') === slug
  )

  if (!categoryName) {
    notFound()
  }

  const tools = getToolsByCategory(categoryName)

  if (tools.length === 0) {
    notFound()
  }

  const topRatedTools = [...tools].sort((a, b) => b.rating - a.rating)
  const categoryIcon = getCategoryIcon(categoryName)

  return (
    <div className="min-h-screen bg-background">
      {/* Back Navigation */}
      <div className="border-b border-border/40">
        <div className="container mx-auto px-4 py-4">
          <Link
            href="/categories"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to categories
          </Link>
        </div>
      </div>

      {/* Header */}
      <div className="border-b border-border/40 bg-gradient-to-br from-primary-500/5 to-accent-500/5">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 text-4xl ring-1 ring-primary-500/20">
              {categoryIcon}
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              {categoryName} Tools
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover {tools.length} powerful {categoryName.toLowerCase()} tools to enhance your workflow
            </p>
          </div>
        </div>
      </div>

      {/* Tools Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-display font-bold mb-2">
            All {categoryName} Tools
          </h2>
          <p className="text-muted-foreground">
            Sorted by rating
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topRatedTools.map((tool, index) => (
            <div
              key={tool.id}
              className="animate-scale-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ToolCard tool={tool} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function getCategoryIcon(category: string): string {
  const icons: { [key: string]: string } = {
    'Conversational AI': '💬',
    'Image Generation': '🎨',
    'Code Assistant': '👨‍💻',
    'Content Writing': '✍️',
    'Video Generation': '🎬',
    'Audio/Video Editing': '🎙️',
    'Writing Assistant': '✅',
    'Transcription': '🦦',
    'Productivity': '📋',
    'Presentation': '📊',
    'Voice Generation': '🗣️',
    'Search & Research': '🔍',
    'Image Editing': '🎯',
    'Music Generation': '🎵',
    'Audio Processing': '🎧',
    'Data Extraction': '🤖',
    'Entertainment': '🐉',
  }
  return icons[category] || '✨'
}
