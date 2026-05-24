import Image from 'next/image'
import type { Metadata } from 'next'
import { studio } from '@/data/studio'
import Footer from '@/components/sections/Footer'

export const metadata: Metadata = {
  title: 'About — Arc Studio',
  description: 'The story, philosophy, and global practice of Arc Studio — a world-leading luxury interior design and architecture consultancy.',
}

export default function AboutPage() {
  return (
    <div className="bg-void min-h-screen">
      {/* Hero */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <Image
          src="/images/hero-lobby.png"
          alt="Arc Studio — About"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/40 to-void/20" />
        <div className="grain-overlay opacity-20 absolute inset-0" />

        <div className="absolute inset-0 flex flex-col justify-end px-6 md:px-16 pb-16 md:pb-24">
          <span className="font-sans text-[9px] tracking-[0.45em] text-stone/50 uppercase block mb-5">
            About the Studio
          </span>
          <h1 className="font-display text-[52px] sm:text-[72px] md:text-[96px] font-light text-bone leading-[0.9] tracking-tight">
            Three decades of<br />
            <span className="text-stone/50">deliberate beauty.</span>
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-36">

        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-28 md:mb-36">
          <div>
            <h2 className="font-display text-[28px] md:text-[38px] font-light text-bone leading-tight mb-8">
              {studio.tagline}
            </h2>
          </div>
          <div className="flex gap-6">
            <div className="w-[1px] bg-gold/40 self-stretch flex-shrink-0" />
            <p className="font-sans text-[15px] text-stone/55 leading-[1.9]">
              {studio.shortBio}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 border-t border-stone/10 mb-28 md:mb-36">
          {studio.stats.map((stat, i) => (
            <div key={i} className="py-10 border-b border-r border-stone/10 last:border-r-0 px-6 first:pl-0">
              <span className="font-display text-[56px] md:text-[72px] font-light text-bone leading-none block mb-2">
                {stat.value}
              </span>
              <p className="font-sans text-[10px] tracking-[0.3em] text-stone/40 uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-28 md:mb-36">
          <div>
            <span className="font-sans text-[10px] tracking-[0.45em] text-stone/35 uppercase block mb-6">
              Our Philosophy
            </span>
            <h2 className="font-display text-[32px] md:text-[44px] font-light text-bone leading-tight">
              The art of making space<br />feel inevitable.
            </h2>
          </div>
          <div>
            <p className="font-sans text-[15px] text-stone/55 leading-[1.9] mb-10">
              {studio.philosophy}
            </p>
            <div className="flex flex-col gap-4">
              {studio.manifesto.map((line, i) => (
                <div key={i} className="flex items-start gap-4 py-3 border-b border-stone/8">
                  <span className="text-gold text-sm mt-0.5">—</span>
                  <span className="font-sans text-[13px] text-stone/50 leading-relaxed">{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Offices */}
        <div className="border-t border-stone/10 pt-14">
          <span className="font-sans text-[10px] tracking-[0.45em] text-stone/35 uppercase block mb-8">
            Global Presence
          </span>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {studio.offices.map((office) => (
              <span key={office} className="font-display text-[20px] md:text-[26px] font-light text-stone/50 hover:text-bone transition-colors duration-300">
                {office}
              </span>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
