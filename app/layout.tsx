import type { Metadata } from 'next'
import './globals.css'
import SmoothScroller from '@/components/ui/SmoothScroller'
import Navbar from '@/components/ui/Navbar'
import Loader from '@/components/ui/Loader'
import CustomCursor from '@/components/ui/CustomCursor'

export const metadata: Metadata = {
  metadataBase: new URL('https://arc-studio-design.vercel.app'),
  title: 'Arc Studio — Luxury Interior Design & Architecture',
  description:
    'Arc Studio is a globally acclaimed interior design and architecture consultancy specializing in luxury hospitality. Ranked among the world\'s leading design practices.',
  keywords: 'luxury interior design, architecture, hospitality design, hotel design, interior architecture',
  openGraph: {
    title: 'Arc Studio — Luxury Interior Design & Architecture',
    description:
      'Globally acclaimed interior design and architecture. Every corner, a canvas. Every moment, a masterpiece.',
    type: 'website',
    images: [{ url: '/images/hero-lobby.png' }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-void text-bone antialiased overflow-x-hidden">
        <Loader />
        <CustomCursor />
        <SmoothScroller>
          <Navbar />
          <main>{children}</main>
        </SmoothScroller>
      </body>
    </html>
  )
}
