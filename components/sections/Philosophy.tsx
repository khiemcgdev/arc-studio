'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { studio } from '@/data/studio'

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-15% 0px' })

  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: i * 0.15 },
    }),
  }

  return (
    <section ref={sectionRef} className="relative w-full bg-void py-24 md:py-36 lg:py-44 overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16">

        {/* Section header */}
        <div className="flex items-baseline gap-8 mb-16 md:mb-24">
          <motion.span
            className="font-display text-[10px] tracking-[0.45em] text-stone/40 uppercase"
            custom={0}
            variants={textVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            Philosophy
          </motion.span>
          <div className="flex-1 h-[1px] bg-stone/10" />
          <motion.span
            className="font-display text-[10px] tracking-[0.45em] text-stone/30 uppercase"
            custom={1}
            variants={textVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            01 / About
          </motion.span>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left: text content */}
          <div>
            {/* Large decorative number */}
            <div className="overflow-hidden mb-10">
              <motion.span
                className="font-display text-[120px] md:text-[160px] font-light text-stone/8 leading-none block"
                custom={0}
                variants={textVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
              >
                01
              </motion.span>
            </div>

            {/* Headline */}
            <div className="overflow-hidden mb-8">
              <motion.h2
                className="font-display text-[36px] md:text-[48px] lg:text-[56px] font-light text-bone leading-tight tracking-[-0.01em]"
                custom={1}
                variants={textVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
              >
                Design is the silent<br />language of experience.
              </motion.h2>
            </div>

            {/* Vertical rule + paragraph */}
            <div className="flex gap-6">
              <div className="w-[1px] bg-gold/40 self-stretch flex-shrink-0" />
              <motion.p
                className="font-sans text-[15px] text-stone/60 leading-[1.85] max-w-[480px]"
                custom={2}
                variants={textVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
              >
                {studio.philosophy}
              </motion.p>
            </div>

            {/* Manifesto lines */}
            <motion.div
              className="mt-12 grid grid-cols-2 gap-4"
              custom={3}
              variants={textVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
            >
              {studio.manifesto.map((line, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-gold mt-1 text-xs">—</span>
                  <span className="font-sans text-[12px] text-stone/50 tracking-wide leading-relaxed">{line}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: image */}
          <motion.div
            ref={imageRef}
            className="relative aspect-[3/4] overflow-hidden"
            initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
            animate={isInView ? { opacity: 1, clipPath: 'inset(0% 0 0 0)' } : {}}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: 0.3 }}
          >
            <Image
              src="/images/project-suite.png"
              alt="Arc Studio — Philosophy"
              fill
              className="object-cover hover:scale-105 transition-transform duration-[2000ms] ease-out"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void/50 to-transparent" />

            {/* Floating label */}
            <div className="absolute bottom-6 left-6">
              <span className="font-sans text-[9px] tracking-[0.4em] text-bone/60 uppercase">
                Grand Metropolitan · Hong Kong
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
