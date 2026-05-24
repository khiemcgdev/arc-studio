'use client'

import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { motion } from 'framer-motion'
import { studio } from '@/data/studio'

export default function StudioNumbers() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-15% 0px' })

  return (
    <section ref={sectionRef} className="relative w-full bg-iron/5 border-t border-b border-stone/8 py-24 md:py-36 overflow-hidden">

      {/* Subtle background texture */}
      <div className="absolute inset-0 grain-overlay opacity-20 pointer-events-none" />

      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16">

        {/* Section label */}
        <motion.div
          className="mb-16 md:mb-20"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1.0 }}
        >
          <span className="font-sans text-[10px] tracking-[0.45em] text-stone/40 uppercase">
            Studio in Numbers
          </span>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
          {studio.stats.map((stat, i) => (
            <motion.div
              key={i}
              className="relative py-10 px-0 border-r border-stone/10 last:border-r-0 first:pl-0 [&:nth-child(2)]:border-r-0 lg:[&:nth-child(2)]:border-r"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: i * 0.12 }}
            >
              <div className="px-6 lg:px-8 first:pl-0">
                {/* Stat value */}
                <div className="overflow-hidden mb-3">
                  <motion.span
                    className="font-display text-[64px] md:text-[80px] lg:text-[96px] font-light text-bone leading-none block"
                    initial={{ y: '100%' }}
                    animate={isInView ? { y: '0%' } : {}}
                    transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: 0.2 + i * 0.12 }}
                  >
                    {stat.value}
                  </motion.span>
                </div>

                {/* Stat label */}
                <p className="font-sans text-[10px] tracking-[0.3em] text-stone/50 uppercase leading-relaxed">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Short bio */}
        <motion.div
          className="mt-20 md:mt-28 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: 0.5 }}
        >
          <div>
            <h2 className="font-display text-[28px] md:text-[38px] lg:text-[44px] font-light text-bone leading-tight tracking-tight">
              A globally acclaimed practice,<br />
              <span className="text-stone/50">three decades in the making.</span>
            </h2>
          </div>
          <div className="flex gap-6">
            <div className="w-[1px] bg-gold/40 self-stretch flex-shrink-0" />
            <p className="font-sans text-[14px] md:text-[15px] text-stone/55 leading-[1.85]">
              {studio.shortBio}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
