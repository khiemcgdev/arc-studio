'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const chapters = [
  {
    index: '01',
    label: 'Concept',
    heading: 'Born from\nsilence.',
    body: 'Every project begins with deep listening — to the site, the culture, the client\'s unarticulated desires. Before a line is drawn, we understand what the space must feel like.',
    image: '/images/hero-lobby.png',
  },
  {
    index: '02',
    label: 'Craft',
    heading: 'Built with\nreverence.',
    body: 'Material selection is a meditation. We source from artisans across four continents, marrying ancient techniques with contemporary precision to produce spaces of enduring beauty.',
    image: '/images/project-restaurant.png',
  },
  {
    index: '03',
    label: 'Experience',
    heading: 'Felt long\nafter leaving.',
    body: 'The highest measure of our work is emotional resonance. Guests return not because the space is beautiful, but because it made them feel something they cannot name.',
    image: '/images/project-pool.png',
  },
]

export default function FeaturedProject() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-5% 0px' })

  return (
    <section ref={sectionRef} className="relative w-full bg-void py-24 md:py-36 overflow-hidden">

      {/* Header */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16 mb-20 md:mb-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] }}
        >
          <span className="font-sans text-[10px] tracking-[0.45em] text-stone/40 uppercase block mb-4">
            Our Process
          </span>
          <h2 className="font-display text-[36px] md:text-[52px] lg:text-[64px] font-light text-bone tracking-tight leading-tight">
            The art of making<br />
            <span className="text-stone/40">space feel inevitable.</span>
          </h2>
        </motion.div>
      </div>

      {/* Chapters */}
      <div className="flex flex-col gap-2">
        {chapters.map((chapter, i) => (
          <Chapter key={i} chapter={chapter} index={i} />
        ))}
      </div>
    </section>
  )
}

function Chapter({ chapter, index }: { chapter: typeof chapters[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])
  const even = index % 2 === 0

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 min-h-[70vh] ${even ? '' : 'lg:[&>*:first-child]:order-2'}`}
    >
      {/* Image side */}
      <div className="relative overflow-hidden min-h-[50vh] lg:min-h-full">
        <motion.div className="absolute inset-0" style={{ y: imageY }}>
          <Image
            src={chapter.image}
            alt={chapter.heading}
            fill
            className="object-cover scale-110"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-void/20" />

        {/* Large ghost index */}
        <div className="absolute bottom-6 right-6">
          <span className="font-display text-[120px] md:text-[160px] font-light text-bone/5 leading-none select-none">
            {chapter.index}
          </span>
        </div>
      </div>

      {/* Text side */}
      <div className={`flex flex-col justify-center px-6 md:px-12 lg:px-16 py-16 lg:py-0 bg-void border-stone/8 ${even ? 'lg:border-l' : 'lg:border-r'}`}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: 0.2 }}
          className="max-w-md"
        >
          {/* Chapter label */}
          <div className="flex items-center gap-4 mb-8">
            <span className="font-sans text-[9px] tracking-[0.45em] text-stone/35 uppercase">
              {chapter.index}
            </span>
            <div className="w-8 h-[1px] bg-stone/20" />
            <span className="font-sans text-[9px] tracking-[0.35em] text-gold/60 uppercase">
              {chapter.label}
            </span>
          </div>

          {/* Heading */}
          <h3 className="font-display text-[38px] md:text-[52px] lg:text-[56px] font-light text-bone leading-tight tracking-tight mb-8 whitespace-pre-line">
            {chapter.heading}
          </h3>

          {/* Divider */}
          <div className="w-12 h-[1px] bg-gold/40 mb-8" />

          {/* Body */}
          <p className="font-sans text-[14px] md:text-[15px] text-stone/55 leading-[1.9]">
            {chapter.body}
          </p>
        </motion.div>
      </div>
    </div>
  )
}
