'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'

const galleryImages = [
  { src: '/images/hero-lobby.png', alt: 'Grand Metropolitan Lobby', aspect: 'aspect-[4/5]' },
  { src: '/images/project-restaurant.png', alt: 'Le Jardin Restaurant', aspect: 'aspect-[3/4]' },
  { src: '/images/project-pool.png', alt: 'Aurora Resort Pool', aspect: 'aspect-[16/9] md:aspect-[4/3]' },
  { src: '/images/project-suite.png', alt: 'Palazzo Suite', aspect: 'aspect-[3/4]' },
  { src: '/images/project-ballroom.png', alt: 'Grand Ballroom', aspect: 'aspect-[4/3]' },
  { src: '/images/project-restaurant.png', alt: 'Private Dining', aspect: 'aspect-[4/5]' },
]

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-5% 0px' })

  return (
    <section ref={sectionRef} className="relative w-full bg-void py-24 md:py-36">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16">

        {/* Header */}
        <motion.div
          className="flex items-baseline justify-between mb-14 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] }}
        >
          <div>
            <span className="font-sans text-[10px] tracking-[0.45em] text-stone/40 uppercase block mb-3">
              Visual Archive
            </span>
            <h2 className="font-display text-[36px] md:text-[48px] font-light text-bone tracking-tight">
              Gallery
            </h2>
          </div>
          <span className="font-display text-[10px] tracking-[0.3em] text-stone/25 uppercase hidden md:block">
            {galleryImages.length} Works
          </span>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-3 md:gap-4 space-y-3 md:space-y-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              className={`relative overflow-hidden break-inside-avoid group ${img.aspect}`}
              initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
              animate={isInView ? { opacity: 1, clipPath: 'inset(0% 0 0 0)' } : {}}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: i * 0.08 }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-void/0 group-hover:bg-void/40 transition-all duration-700" />

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]">
                <span className="font-sans text-[9px] tracking-[0.35em] text-bone/70 uppercase">
                  {img.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
