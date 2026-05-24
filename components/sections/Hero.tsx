'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1]

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          yPercent: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5,
          },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const titleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.14, delayChildren: 1.2 },
    },
  }

  const lineVariants = {
    hidden: { y: '110%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: { duration: 1.4, ease: EASE },
    },
  }

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden bg-void">

      {/* Background image with Ken Burns */}
      <div ref={imageRef} className="absolute inset-0 scale-110">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1.0 }}
          transition={{ duration: 8, ease: 'easeOut' }}
        >
          <Image
            src="/images/hero-lobby.png"
            alt="Arc Studio — Grand Metropolitan Hotel Lobby"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
      </div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/30 to-void/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-void/40 via-transparent to-transparent" />

      {/* Film grain */}
      <div className="absolute inset-0 grain-overlay opacity-30 pointer-events-none" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end pb-16 md:pb-20 px-6 md:px-12 lg:px-16">

        {/* Eyebrow */}
        <motion.div
          className="mb-6 md:mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: EASE, delay: 0.8 }}
        >
          <span className="font-sans text-[9px] md:text-[10px] tracking-[0.45em] text-stone/70 uppercase">
            Interior Design · Architecture · Art Curation
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.div
          className="overflow-hidden"
          variants={titleVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="overflow-hidden">
            <motion.h1
              className="font-display text-[52px] sm:text-[72px] md:text-[96px] lg:text-[120px] xl:text-[140px] font-light text-bone leading-[0.9] tracking-[-0.02em]"
              variants={lineVariants}
            >
              Every Corner,
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.div
              className="font-display text-[52px] sm:text-[72px] md:text-[96px] lg:text-[120px] xl:text-[140px] font-light text-bone/55 leading-[0.9] tracking-[-0.02em]"
              variants={lineVariants}
            >
              A Canvas.
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom row */}
        <motion.div
          className="flex items-end justify-between mt-10 md:mt-14"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 2.2 }}
        >
          <p className="font-sans text-[12px] md:text-[13px] text-stone/55 max-w-[260px] leading-relaxed tracking-wide hidden md:block">
            A globally acclaimed design practice.<br />
            Shaping luxury across 40 countries.
          </p>

          <div className="flex items-center gap-4 ml-auto">
            <span className="font-sans text-[9px] tracking-[0.4em] text-stone/50 uppercase">Scroll</span>
            <div className="relative w-12 h-[1px] bg-stone/30 overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 w-full bg-bone"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'linear', repeatDelay: 0.6 }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
