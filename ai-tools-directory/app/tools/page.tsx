'use client'

import { useState, useMemo, useCallback } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { getAllTools, getCategories } from '@/lib/tools'
import { ToolCard } from '@/components/ToolCard'
import { Tool } from '@/types/tool'

export default function ToolsPage() {
  const allTools = useMemo(() => getAllTools(), [])
  const categories = useMemo(() => getCategories(), [])

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedPricing, setSelectedPricing] = useState<string>('all')
  const [minRating, setMinRating] = useState<number>(0)
  const [sortBy, setSortBy] = useState<string>('rating')
  const [showFilters, setShowFilters] = useState(false)

  const filteredAndSortedTools = useMemo(() => {
    const filtered = allTools.filter((tool: Tool) => {
      const matchesSearch =
        searchQuery === '' ||
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesCategory =
        selectedCategory === 'all' || tool.category === selectedCategory

      const matchesPricing =
        selectedPricing === 'all' ||
        (selectedPricing === 'free' && tool.pricing.toLowerCase().includes('free')) ||
        (selectedPricing === 'paid' &&
          (!tool.pricing.toLowerCase().includes('free') || tool.pricing.includes('tier')))

      const matchesRating = tool.rating >= minRating

      return matchesSearch && matchesCategory && matchesPricing && matchesRating
    })

    // Sort
    filtered.sort((a: Tool, b: Tool) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating
        case 'name':
          return a.name.localeCompare(b.name)
        case 'newest':
          return b.releaseYear - a.releaseYear
        case 'popular':
          // Simple popularity based on user count (removing "M+" or "K+")
          const aUsers = parseInt(a.users.replace(/[MK+]/g, ''))
          const bUsers = parseInt(b.users.replace(/[MK+]/g, ''))
          return bUsers - aUsers
        default:
          return 0
      }
    })

    return filtered
  }, [allTools, searchQuery, selectedCategory, selectedPricing, minRating, sortBy])

  const clearFilters = useCallback(() => {
    setSearchQuery('')
    setSelectedCategory('all')
    setSelectedPricing('all')
    setMinRating(0)
    setSortBy('rating')
  }, [])

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedCategory !== 'all' ||
    selectedPricing !== 'all' ||
    minRating > 0 ||
    sortBy !== 'rating'

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/40 bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Explore AI Tools
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Discover and compare {allTools.length}+ AI tools across {categories.length} categories
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Filters</h3>
                  {hasActiveFilters && (
                    <button
                      onClick={clearFilters}
                      className="text-xs text-primary-500 hover:text-primary-600 transition-colors"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {/* Category Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={e => setSelectedCategory(e.target.value)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  >
                    <option value="all">All Categories</option>
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Pricing Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Pricing</label>
                  <select
                    value={selectedPricing}
                    onChange={e => setSelectedPricing(e.target.value)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  >
                    <option value="all">All Pricing</option>
                    <option value="free">Free</option>
                    <option value="paid">Paid</option>
                  </select>
                </div>

                {/* Rating Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">
                    Minimum Rating: {minRating > 0 ? minRating.toFixed(1) : 'Any'}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    step="0.5"
                    value={minRating}
                    onChange={e => setMinRating(parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>0</span>
                    <span>5</span>
                  </div>
                </div>

                {/* Sort By */}
                <div>
                  <label className="block text-sm font-medium mb-2">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  >
                    <option value="rating">Highest Rated</option>
                    <option value="popular">Most Popular</option>
                    <option value="name">Name (A-Z)</option>
                    <option value="newest">Newest</option>
                  </select>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search and Mobile Filter Toggle */}
            <div className="mb-6 space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search tools by name, category, or features..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background pl-12 pr-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>

              {/* Mobile Filter Button */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden w-full flex items-center justify-center space-x-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filters {hasActiveFilters && '(Active)'}</span>
              </button>

              {/* Mobile Filters */}
              {showFilters && (
                <div className="lg:hidden space-y-4 rounded-lg border border-border bg-card p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">Filters</h3>
                    {hasActiveFilters && (
                      <button
                        onClick={clearFilters}
                        className="text-xs text-primary-500 hover:text-primary-600"
                      >
                        Clear all
                      </button>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Category</label>
                    <select
                      value={selectedCategory}
                      onChange={e => setSelectedCategory(e.target.value)}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                    >
                      <option value="all">All Categories</option>
                      {categories.map(category => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Pricing</label>
                    <select
                      value={selectedPricing}
                      onChange={e => setSelectedPricing(e.target.value)}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                    >
                      <option value="all">All Pricing</option>
                      <option value="free">Free</option>
                      <option value="paid">Paid</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Sort By</label>
                    <select
                      value={sortBy}
                      onChange={e => setSortBy(e.target.value)}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                    >
                      <option value="rating">Highest Rated</option>
                      <option value="popular">Most Popular</option>
                      <option value="name">Name (A-Z)</option>
                      <option value="newest">Newest</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Results Count */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {filteredAndSortedTools.length} of {allTools.length} tools
              </p>
            </div>

            {/* Tools Grid */}
            {filteredAndSortedTools.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredAndSortedTools.map((tool: Tool, index: number) => (
                  <div
                    key={tool.id}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <ToolCard tool={tool} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">No tools found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters or search query
                </p>
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center px-6 py-2 rounded-lg bg-primary-500 text-white hover:bg-primary-600 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
