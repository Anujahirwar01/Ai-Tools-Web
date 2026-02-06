import { Tool } from '@/types/tool'
import toolsData from '@/data/tools.json'

export function getAllTools(): Tool[] {
  return toolsData as Tool[]
}

export function getToolBySlug(slug: string): Tool | undefined {
  return getAllTools().find(tool => tool.slug === slug)
}

export function getToolsByCategory(category: string): Tool[] {
  return getAllTools().filter(tool => tool.category === category)
}

export function getCategories(): string[] {
  const categories = new Set(getAllTools().map(tool => tool.category))
  return Array.from(categories).sort()
}

export function getTopRatedTools(limit: number = 10): Tool[] {
  return getAllTools()
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit)
}

export function getFeaturedTools(): Tool[] {
  return getAllTools()
    .filter(tool => tool.rating >= 4.5)
    .slice(0, 6)
}

export function searchTools(query: string): Tool[] {
  const lowercaseQuery = query.toLowerCase()
  return getAllTools().filter(
    tool =>
      tool.name.toLowerCase().includes(lowercaseQuery) ||
      tool.description.toLowerCase().includes(lowercaseQuery) ||
      tool.category.toLowerCase().includes(lowercaseQuery) ||
      tool.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  )
}

export function filterTools(
  category?: string,
  priceRange?: string,
  minRating?: number
): Tool[] {
  let filtered = getAllTools()

  if (category && category !== 'all') {
    filtered = filtered.filter(tool => tool.category === category)
  }

  if (priceRange) {
    filtered = filtered.filter(tool => {
      if (priceRange === 'free') {
        return tool.pricing.toLowerCase().includes('free')
      } else if (priceRange === 'paid') {
        return !tool.pricing.toLowerCase().includes('free') || tool.pricing.includes('tier')
      }
      return true
    })
  }

  if (minRating) {
    filtered = filtered.filter(tool => tool.rating >= minRating)
  }

  return filtered
}

export function getRelatedTools(currentTool: Tool, limit: number = 4): Tool[] {
  return getAllTools()
    .filter(tool => 
      tool.id !== currentTool.id && 
      (tool.category === currentTool.category || 
       tool.tags.some(tag => currentTool.tags.includes(tag)))
    )
    .slice(0, limit)
}
