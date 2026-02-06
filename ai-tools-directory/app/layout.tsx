import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'block',
  preload: true,
  weight: '700',
  adjustFontFallback: true,
  fallback: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Arial'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  preload: true,
  weight: ['400', '500', '600'],
  adjustFontFallback: true,
})

export const metadata: Metadata = {
  title: 'AI Tools Hub - Discover the Best AI Tools & Software',
  description: 'Comprehensive directory of the latest and most powerful AI tools across categories including image generation, code assistants, content writing, and more.',
  keywords: 'AI tools, artificial intelligence, ChatGPT, Midjourney, AI software, machine learning, AI directory',
  authors: [{ name: 'AI Tools Hub' }],
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  openGraph: {
    title: 'AI Tools Hub - Discover the Best AI Tools & Software',
    description: 'Comprehensive directory of AI tools for every need',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <style dangerouslySetInnerHTML={{
          __html: `
            h1 { 
              font-display: block;
              text-rendering: optimizeSpeed;
              -webkit-font-smoothing: antialiased;
              contain: layout style paint;
              transform: translateZ(0);
            }
            body { visibility: visible !important; }
            * { -webkit-tap-highlight-color: transparent; }
          `
        }} />
      </head>
      <body className={`${spaceGrotesk.variable} ${inter.variable} font-body antialiased`}>
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
