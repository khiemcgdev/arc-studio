'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { studio } from '@/data/studio'

export default function Awards() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-10% 0px' })

  return (
    <section ref={sectionRef} className="relative w-full bg-void border-t border-stone/8 py-24 md:py-36">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16">

        {/* Header */}
        <motion.div
          className="mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] }}
        >
          <span className="font-sans text-[10px] tracking-[0.45em] text-stone/40 uppercase block mb-3">
            Recognition
          </span>
          <h2 className="font-display text-[36px] md:text-[48px] font-light text-bone tracking-tight">
            Awards &amp; Accolades
          </h2>
        </motion.div>

        {/* Awards list */}
        <div className="flex flex-col">
          {studio.awards.map((award, i) => (
            <motion.div
              key={i}
              className="group flex items-start md:items-center justify-between py-6 border-b border-stone/8 gap-6 cursor-default"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: i * 0.06 }}
            >
              <div className="flex items-start md:items-center gap-5 md:gap-8 flex-1 min-w-0">
                {/* Year */}
                <span className="font-sans text-[11px] tracking-[0.3em] text-stone/30 w-12 flex-shrink-0">
                  {award.year}
                </span>

                {/* Vertical rule */}
                <div className="w-[1px] h-8 md:h-5 bg-stone/15 flex-shrink-0" />

                {/* Award details */}
                <div className="min-w-0">
                  <p className="font-display text-[18px] md:text-[22px] font-light text-bone/80 group-hover:text-bone transition-colors duration-300 truncate">
                    {award.name}
                  </p>
                  <p className="font-sans text-[11px] tracking-[0.2em] text-stone/40 uppercase mt-0.5 truncate">
                    {award.category}
                  </p>
                </div>
              </div>

              {/* Hover arrow */}
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0">
                <div className="w-5 h-[1px] bg-gold" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Total count */}
        <motion.div
          className="mt-12 flex items-center gap-4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1.0, delay: 0.6 }}
        >
          <span className="font-display text-[11px] tracking-[0.35em] text-stone/30 uppercase">
            100+ International Awards &amp; Recognitions
          </span>
        </motion.div>
      </div>
    </section>
  )
}
