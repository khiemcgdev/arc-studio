import type { Metadata } from 'next'
import { studio } from '@/data/studio'
import Footer from '@/components/sections/Footer'

export const metadata: Metadata = {
  title: 'Awards — Arc Studio',
  description: 'Global accolades and architectural honors received by Arc Studio.',
}

export default function AwardsPage() {
  return (
    <div className="bg-void min-h-screen pt-32 md:pt-40">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Header */}
        <div className="mb-20 md:mb-32">
          <span className="font-sans text-[10px] tracking-[0.45em] text-stone/40 uppercase block mb-4">
            Recognition
          </span>
          <h1 className="font-display text-[52px] md:text-[80px] lg:text-[100px] font-light text-bone tracking-tight leading-none mb-6">
            Awards &amp; Laurels
          </h1>
          <div className="w-full h-[1px] bg-stone/10 mt-12" />
        </div>

        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 mb-24 md:mb-36">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[28px] md:text-[38px] font-light text-bone leading-tight">
              A standard of quality recognized by the world&apos;s leading design juries.
            </h2>
          </div>
          <div className="lg:col-span-6 flex items-end">
            <p className="font-sans text-[14px] text-stone/55 leading-[1.8] max-w-xl">
              Over the course of three decades, our projects have been honored for architectural innovation, historical reverence, and sensory experience. These accolades reflect the dedication of our global teams and the vision of partners who trust us with their legacies.
            </p>
          </div>
        </div>

        {/* Big list */}
        <div className="flex flex-col mb-32 md:mb-44">
          {studio.awards.map((award, i) => (
            <div 
              key={i} 
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center py-7 border-t border-stone/10 hover:bg-white/[0.01] transition-colors duration-300 px-2"
            >
              <div className="md:col-span-2">
                <span className="font-sans text-[11px] tracking-[0.25em] text-stone/30">
                  {award.year}
                </span>
              </div>
              <div className="md:col-span-6">
                <h3 className="font-display text-[20px] md:text-[24px] font-light text-bone">
                  {award.name}
                </h3>
              </div>
              <div className="md:col-span-4 text-left md:text-right">
                <span className="font-sans text-[11px] tracking-[0.2em] text-gold/75 uppercase">
                  {award.category}
                </span>
              </div>
            </div>
          ))}
          <div className="border-t border-stone/10" />
        </div>

      </div>
      <Footer />
    </div>
  )
}
