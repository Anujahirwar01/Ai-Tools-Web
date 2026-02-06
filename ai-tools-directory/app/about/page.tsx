import { Sparkles, Target, Zap } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'About Us | AI Tools Hub',
  description: 'Learn about AI Tools Hub - your comprehensive directory for discovering the best AI tools and software.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="border-b border-border/40 bg-gradient-to-br from-primary-500/5 to-accent-500/5">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-6 inline-flex items-center rounded-full bg-primary-500/10 px-4 py-2 text-sm font-medium text-primary-500">
              <Sparkles className="mr-2 h-4 w-4" />
              About AI Tools Hub
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Your Gateway to the{' '}
              <span className="gradient-text">AI Revolution</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              We're on a mission to help you discover, compare, and choose the perfect AI tools
              to supercharge your productivity and creativity.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="rounded-2xl border border-border bg-card p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 text-2xl">
                <Target className="h-6 w-6 text-primary-500" />
              </div>
              <h2 className="text-2xl font-display font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground">
                To democratize access to AI technology by curating and showcasing the best AI tools
                across all categories. We believe everyone should be able to harness the power of AI,
                regardless of their technical background.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 text-2xl">
                <Zap className="h-6 w-6 text-accent-500" />
              </div>
              <h2 className="text-2xl font-display font-bold mb-4">What We Do</h2>
              <p className="text-muted-foreground">
                We carefully research, test, and categorize AI tools to help you find exactly what you need.
                From image generation to code assistants, we cover the entire spectrum of AI applications.
              </p>
            </div>
          </div>

          {/* Story Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-display font-bold mb-6 text-center">Our Story</h2>
            <div className="prose prose-lg dark:prose-invert mx-auto">
              <p className="text-muted-foreground">
                AI Tools Hub was born out of a simple observation: the AI landscape was becoming
                increasingly complex and overwhelming. With new tools launching every week, it was
                nearly impossible to keep track of what's available and which tools actually deliver
                on their promises.
              </p>
              <p className="text-muted-foreground">
                We decided to change that. Our team of AI enthusiasts and tech experts started
                curating a comprehensive directory of AI tools, testing them rigorously, and
                organizing them in a way that makes sense to real users.
              </p>
              <p className="text-muted-foreground">
                Today, we're proud to be one of the most comprehensive AI tool directories,
                helping thousands of professionals, creators, and businesses discover the tools
                that transform their work.
              </p>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            <div className="text-center p-6 rounded-xl border border-border bg-card">
              <div className="text-3xl font-bold gradient-text mb-2">50+</div>
              <div className="text-sm text-muted-foreground">AI Tools</div>
            </div>
            <div className="text-center p-6 rounded-xl border border-border bg-card">
              <div className="text-3xl font-bold gradient-text mb-2">15+</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
            <div className="text-center p-6 rounded-xl border border-border bg-card">
              <div className="text-3xl font-bold gradient-text mb-2">200M+</div>
              <div className="text-sm text-muted-foreground">Total Users</div>
            </div>
            <div className="text-center p-6 rounded-xl border border-border bg-card">
              <div className="text-3xl font-bold gradient-text mb-2">Daily</div>
              <div className="text-sm text-muted-foreground">Updates</div>
            </div>
          </div>

          {/* Values Section */}
          <div>
            <h2 className="text-3xl font-display font-bold mb-8 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl border border-border bg-card">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-lg font-semibold mb-2">Quality Over Quantity</h3>
                <p className="text-sm text-muted-foreground">
                  We focus on curating the best tools, not listing everything available.
                </p>
              </div>
              <div className="p-6 rounded-xl border border-border bg-card">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-lg font-semibold mb-2">Transparency</h3>
                <p className="text-sm text-muted-foreground">
                  Honest reviews and clear information to help you make informed decisions.
                </p>
              </div>
              <div className="p-6 rounded-xl border border-border bg-card">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-lg font-semibold mb-2">Innovation</h3>
                <p className="text-sm text-muted-foreground">
                  We stay ahead of the curve, bringing you the latest and greatest AI tools.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="border-t border-border/40 bg-gradient-to-br from-primary-500/5 to-accent-500/5">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-display font-bold mb-4">
              Ready to Explore?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Start discovering the AI tools that will transform your work
            </p>
            <Link
              href="/tools"
              className="inline-flex items-center justify-center rounded-lg bg-primary-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/50 transition-all hover:bg-primary-600 hover:shadow-xl hover:scale-105"
            >
              Browse All Tools
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
