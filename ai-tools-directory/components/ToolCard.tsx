import Link from 'next/link'
import { Tool } from '@/types/tool'
import { Star, ExternalLink, TrendingUp } from 'lucide-react'
import { memo } from 'react'

interface ToolCardProps {
  tool: Tool
}

export const ToolCard = memo(function ToolCard({ tool }: ToolCardProps) {
  const isPaidTool = !tool.pricing.toLowerCase().includes('free') || tool.pricing.includes('tier')

  return (
    <Link href={`/tools/${tool.slug}`} prefetch={true}>
      <div className="group relative h-full overflow-hidden rounded-2xl border border-border/50 bg-card p-6 transition-all duration-200 hover:border-primary-500/50 hover:shadow-lg hover:-translate-y-0.5">

        <div className="relative">
          {/* Header */}
          <div className="mb-4 flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 text-2xl ring-1 ring-primary-500/20 group-hover:scale-110 transition-transform">
                {tool.logo}
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg group-hover:text-primary-500 transition-colors">
                  {tool.name}
                </h3>
                <p className="text-xs text-muted-foreground">{tool.company}</p>
              </div>
            </div>

            {tool.rating >= 4.5 && (
              <div className="flex items-center space-x-1 rounded-full bg-accent-500/10 px-2 py-1 text-xs font-medium text-accent-600 dark:text-accent-400">
                <TrendingUp className="h-3 w-3" />
                <span>Hot</span>
              </div>
            )}
          </div>

          {/* Category Badge */}
          <div className="mb-3">
            <span className="inline-flex items-center rounded-full bg-primary-500/10 px-3 py-1 text-xs font-medium text-primary-600 dark:text-primary-400 ring-1 ring-primary-500/20">
              {tool.category}
            </span>
          </div>

          {/* Description */}
          <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
            {tool.description}
          </p>

          {/* Features */}
          <div className="mb-4 flex flex-wrap gap-1">
            {tool.features.slice(0, 3).map((feature, index) => (
              <span
                key={index}
                className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground"
              >
                {feature}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-border/50">
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 fill-accent-500 text-accent-500" />
                <span className="font-medium">{tool.rating}</span>
              </div>
              <div className="flex items-center">
                <span>{tool.users} users</span>
              </div>
            </div>

            <div className="flex items-center text-xs font-medium text-muted-foreground">
              {isPaidTool ? (
                <span className="text-primary-600 dark:text-primary-400">Paid</span>
              ) : (
                <span className="text-green-600 dark:text-green-400">Free</span>
              )}
            </div>
          </div>

          {/* Hover indicator */}
          <div className="absolute bottom-6 right-6 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <ExternalLink className="h-4 w-4 text-primary-500" />
          </div>
        </div>
      </div>
    </Link>
  )
})
