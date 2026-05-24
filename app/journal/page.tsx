import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Footer from '@/components/sections/Footer'

export const metadata: Metadata = {
  title: 'Journal — Arc Studio',
  description: 'Essays, design thoughts, and field notes from the partners and directors at Arc Studio.',
}

const journalEntries = [
  {
    slug: 'the-art-of-arrival',
    index: '01',
    category: 'Design Philosophy',
    title: 'The Art of Arrival: Orchestrating the Threshold Experience',
    date: 'April 14, 2026',
    excerpt: 'The first five seconds of entering a space dictate the next five hours. We explore the geometry, compression, and release that make a hotel lobby feel like sanctuary.',
    image: '/images/hero-lobby.png',
  },
  {
    slug: 'material-honesty-raw-stone',
    index: '02',
    category: 'Craftsmanship',
    title: 'Material Honesty: Working with Raw Travertine and Cast Bronze',
    date: 'March 28, 2026',
    excerpt: 'Luxury is not found in high-gloss finishes, but in the texture of stone left raw, and metals that develop a rich patina over decades of touch.',
    image: '/images/project-restaurant.png',
  },
  {
    slug: 'geometry-of-silence',
    index: '03',
    category: 'Spatial Design',
    title: 'The Geometry of Silence: Acoustic Architecture in High-Density Cities',
    date: 'February 10, 2026',
    excerpt: 'In urban centers like Tokyo and London, acoustic sanctuary is the ultimate luxury. How spatial proportions and porous micro-textures block the noise of the world.',
    image: '/images/project-suite.png',
  },
]

export default function JournalPage() {
  return (
    <div className="bg-void min-h-screen pt-32 md:pt-40">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16 animate-fade-in">
        
        {/* Header */}
        <div className="mb-20 md:mb-32">
          <span className="font-sans text-[10px] tracking-[0.45em] text-stone/40 uppercase block mb-4">
            Insights &amp; Essays
          </span>
          <h1 className="font-display text-[52px] md:text-[80px] lg:text-[100px] font-light text-bone tracking-tight leading-none mb-6">
            Journal
          </h1>
          <div className="w-full h-[1px] bg-stone/10 mt-12" />
        </div>

        {/* Featured Journal Item */}
        {journalEntries.length > 0 && (
          <div className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 mb-28 md:mb-40">
            <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-iron/20">
              <Image
                src={journalEntries[0].image}
                alt={journalEntries[0].title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-[2000ms] ease-out"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/50 to-transparent pointer-events-none" />
              <div className="grain-overlay opacity-15" />
            </div>
            
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-4">
                <span className="font-sans text-[10px] tracking-[0.3em] text-gold uppercase">
                  {journalEntries[0].category}
                </span>
                <span className="text-stone/30 text-xs">·</span>
                <span className="font-sans text-[10px] tracking-[0.2em] text-stone/40">
                  {journalEntries[0].date}
                </span>
              </div>
              <h2 className="font-display text-[32px] md:text-[40px] font-light text-bone leading-tight mb-6 group-hover:text-gold transition-colors duration-500">
                <Link href={`/journal/${journalEntries[0].slug}`}>
                  {journalEntries[0].title}
                </Link>
              </h2>
              <p className="font-sans text-[14px] text-stone/50 leading-[1.8] mb-8">
                {journalEntries[0].excerpt}
              </p>
              <div>
                <Link 
                  href={`/journal/${journalEntries[0].slug}`} 
                  className="font-sans text-[10px] tracking-[0.35em] uppercase text-bone luxury-link"
                >
                  Read Essay
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Journal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24 mb-32 md:mb-44">
          {journalEntries.slice(1).map((entry, i) => (
            <div key={i} className="group flex flex-col">
              <div className="relative aspect-[16/11] overflow-hidden bg-iron/20 mb-8">
                <Image
                  src={entry.image}
                  alt={entry.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-[2000ms] ease-out"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/50 to-transparent pointer-events-none" />
                <div className="grain-overlay opacity-15" />
              </div>
              
              <div className="flex items-center gap-4 mb-3">
                <span className="font-sans text-[9px] tracking-[0.3em] text-gold uppercase">
                  {entry.category}
                </span>
                <span className="text-stone/30 text-xs">·</span>
                <span className="font-sans text-[9px] tracking-[0.2em] text-stone/40">
                  {entry.date}
                </span>
              </div>
              
              <h3 className="font-display text-[24px] md:text-[28px] font-light text-bone mb-4 group-hover:text-gold transition-colors duration-500 leading-snug">
                <Link href={`/journal/${entry.slug}`}>
                  {entry.title}
                </Link>
              </h3>
              
              <p className="font-sans text-[13px] text-stone/50 leading-relaxed mb-6">
                {entry.excerpt}
              </p>
              
              <div>
                <Link 
                  href={`/journal/${entry.slug}`} 
                  className="font-sans text-[9px] tracking-[0.35em] uppercase text-bone luxury-link"
                >
                  Read Essay
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
      <Footer />
    </div>
  )
}
