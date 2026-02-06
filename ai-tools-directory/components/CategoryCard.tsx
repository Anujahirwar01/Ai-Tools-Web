import Link from 'next/link'
import { getToolsByCategory } from '@/lib/tools'
import { ArrowRight } from 'lucide-react'
import { memo } from 'react'

interface CategoryCardProps {
  category: string
}

const categoryIcons: { [key: string]: string } = {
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

export const CategoryCard = memo(function CategoryCard({ category }: CategoryCardProps) {
  const toolsCount = getToolsByCategory(category).length
  const icon = categoryIcons[category] || '✨'
  const slug = category.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-')

  return (
    <Link href={`/categories/${slug}`} prefetch={true}>
      <div className="group relative overflow-hidden rounded-xl border border-border/50 bg-card p-6 transition-all duration-200 hover:border-primary-500/50 hover:shadow-md hover:-translate-y-0.5">

        <div className="relative">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500/20 to-accent-500/20 text-2xl ring-1 ring-primary-500/20 group-hover:scale-110 transition-transform">
              {icon}
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1" />
          </div>

          <h3 className="mb-2 font-display font-semibold text-lg group-hover:text-primary-500 transition-colors">
            {category}
          </h3>

          <p className="text-sm text-muted-foreground">
            {toolsCount} {toolsCount === 1 ? 'tool' : 'tools'}
          </p>
        </div>
      </div>
    </Link>
  )
})
