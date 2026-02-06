import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ExternalLink,
  Star,
  Users,
  Calendar,
  DollarSign,
  Building2,
  CheckCircle2,
  Tag
} from 'lucide-react'
import { getAllTools, getToolBySlug, getRelatedTools } from '@/lib/tools'
import { ToolCard } from '@/components/ToolCard'

export async function generateStaticParams() {
  const tools = getAllTools()
  return tools.map(tool => ({
    slug: tool.slug,
  }))
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const tool = getToolBySlug(slug)

  if (!tool) {
    return {
      title: 'Tool Not Found',
    }
  }

  return {
    title: `${tool.name} - ${tool.category} | AI Tools Hub`,
    description: tool.description,
    keywords: tool.tags.join(', '),
  }
}

export default async function ToolPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const tool = getToolBySlug(slug)

  if (!tool) {
    notFound()
  }

  const relatedTools = getRelatedTools(tool)
  const isPaidTool = !tool.pricing.toLowerCase().includes('free') || tool.pricing.includes('tier')

  return (
    <div className="min-h-screen bg-background">
      {/* Back Navigation */}
      <div className="border-b border-border/40">
        <div className="container mx-auto px-4 py-4">
          <Link
            href="/tools"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to all tools
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <div className="border-b border-border/40 bg-gradient-to-br from-primary-500/5 to-accent-500/5">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="max-w-5xl">
            <div className="flex items-start gap-6 mb-6">
              <div className="flex h-20 w-20 md:h-24 md:w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 text-5xl md:text-6xl ring-1 ring-primary-500/20 flex-shrink-0">
                {tool.logo}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="inline-flex items-center rounded-full bg-primary-500/10 px-3 py-1 text-sm font-medium text-primary-600 dark:text-primary-400 ring-1 ring-primary-500/20">
                    {tool.category}
                  </span>
                  {tool.rating >= 4.5 && (
                    <span className="inline-flex items-center rounded-full bg-accent-500/10 px-3 py-1 text-sm font-medium text-accent-600 dark:text-accent-400">
                      ⭐ Top Rated
                    </span>
                  )}
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-bold mb-3">
                  {tool.name}
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-6">
                  {tool.description}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <Star className="h-5 w-5 fill-accent-500 text-accent-500" />
                    <span className="font-semibold">{tool.rating}</span>
                    <span className="text-muted-foreground">rating</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <span className="font-semibold">{tool.users}</span>
                    <span className="text-muted-foreground">users</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Building2 className="h-5 w-5 text-muted-foreground" />
                    <span>{tool.company}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <span>{tool.releaseYear}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-all hover:shadow-lg hover:shadow-primary-500/50 hover:scale-105"
              >
                Visit {tool.name}
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
              <div className="flex items-center space-x-2 px-6 py-3 rounded-lg border-2 border-border bg-background">
                <DollarSign className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">{tool.pricing}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Main Content Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* About */}
              <section>
                <h2 className="text-2xl font-display font-bold mb-4">About {tool.name}</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {tool.longDescription}
                </p>
              </section>

              {/* Features */}
              <section>
                <h2 className="text-2xl font-display font-bold mb-4">Key Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tool.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-start space-x-3 p-4 rounded-lg border border-border bg-card hover:border-primary-500/50 transition-colors"
                    >
                      <CheckCircle2 className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Tags */}
              <section>
                <h2 className="text-2xl font-display font-bold mb-4">Tags</h2>
                <div className="flex flex-wrap gap-2">
                  {tool.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center rounded-full bg-muted px-4 py-2 text-sm hover:bg-primary-500/10 hover:text-primary-500 transition-colors cursor-pointer"
                    >
                      <Tag className="mr-1 h-3 w-3" />
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Info */}
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-semibold mb-4">Quick Info</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category</span>
                    <span className="font-medium">{tool.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pricing</span>
                    <span className={`font-medium ${isPaidTool ? 'text-primary-600 dark:text-primary-400' : 'text-green-600 dark:text-green-400'}`}>
                      {isPaidTool ? 'Paid' : 'Free'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Rating</span>
                    <span className="font-medium">{tool.rating}/5.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Users</span>
                    <span className="font-medium">{tool.users}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Released</span>
                    <span className="font-medium">{tool.releaseYear}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Company</span>
                    <span className="font-medium">{tool.company}</span>
                  </div>
                </div>
              </div>

              {/* CTA Box */}
              <div className="rounded-xl border border-primary-500/50 bg-gradient-to-br from-primary-500/10 to-accent-500/10 p-6">
                <h3 className="font-semibold mb-2">Ready to try {tool.name}?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Visit the official website to get started.
                </p>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center px-4 py-2 rounded-lg bg-primary-500 text-white font-medium hover:bg-primary-600 transition-colors"
                >
                  Visit Website
                </a>
              </div>
            </div>
          </div>

          {/* Related Tools */}
          {relatedTools.length > 0 && (
            <section className="pt-8 border-t border-border/40">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-display font-bold mb-2">
                  Similar Tools
                </h2>
                <p className="text-muted-foreground">
                  Explore more tools in the {tool.category} category
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedTools.map(relatedTool => (
                  <ToolCard key={relatedTool.id} tool={relatedTool} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
