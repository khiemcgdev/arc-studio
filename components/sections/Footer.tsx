'use client'

import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { studio } from '@/data/studio'
import { navigation } from '@/data/navigation'

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-5% 0px' })

  return (
    <footer ref={sectionRef} className="relative w-full bg-void border-t border-stone/8 overflow-hidden">

      {/* Grain overlay */}
      <div className="absolute inset-0 grain-overlay opacity-20 pointer-events-none" />

      {/* CTA hero block */}
      <div className="relative px-6 md:px-12 lg:px-16 pt-24 md:pt-36 pb-16 md:pb-24 border-b border-stone/8">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] }}
        >
          <span className="font-sans text-[10px] tracking-[0.45em] text-stone/35 uppercase block mb-8">
            Start a Conversation
          </span>
          <h2 className="font-display text-[48px] sm:text-[64px] md:text-[80px] lg:text-[100px] xl:text-[120px] font-light text-bone leading-[0.9] tracking-tight mb-14 max-w-5xl">
            Let&apos;s Create<br />
            <span className="text-stone/40">Together.</span>
          </h2>

          <a
            href="mailto:studio@arc.com"
            className="group inline-flex items-center gap-6"
          >
            <span className="font-display text-[18px] md:text-[22px] font-light text-bone/60 group-hover:text-bone transition-colors duration-500">
              studio@arc.com
            </span>
            <div className="w-10 h-[1px] bg-stone/30 group-hover:w-24 group-hover:bg-gold transition-all duration-700" />
          </a>
        </motion.div>
      </div>

      {/* Main footer grid */}
      <div className="relative px-6 md:px-12 lg:px-16 py-14 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">

          {/* Brand */}
          <motion.div
            className="col-span-2 md:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: 0.1 }}
          >
            <span className="font-display text-[11px] tracking-[0.45em] uppercase text-bone block mb-4">
              Arc Studio
            </span>
            <p className="font-sans text-[12px] text-stone/40 leading-relaxed max-w-[200px]">
              Globally acclaimed interior design and architecture consultancy.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: 0.15 }}
          >
            <p className="font-sans text-[9px] tracking-[0.4em] text-stone/30 uppercase mb-5">Navigation</p>
            <ul className="flex flex-col gap-3">
              {navigation.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-[12px] text-stone/50 hover:text-bone transition-colors duration-300 tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Offices */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: 0.2 }}
          >
            <p className="font-sans text-[9px] tracking-[0.4em] text-stone/30 uppercase mb-5">Global Offices</p>
            <ul className="flex flex-col gap-2">
              {studio.offices.map((office) => (
                <li key={office}>
                  <span className="font-sans text-[12px] text-stone/40 tracking-wide">{office}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: 0.25 }}
          >
            <p className="font-sans text-[9px] tracking-[0.4em] text-stone/30 uppercase mb-5">Connect</p>
            <div className="flex flex-col gap-3">
              <a href="mailto:studio@arc.com" className="font-sans text-[12px] text-stone/50 hover:text-bone transition-colors duration-300">
                studio@arc.com
              </a>
              <a href="tel:+85212345678" className="font-sans text-[12px] text-stone/50 hover:text-bone transition-colors duration-300">
                +852 1234 5678
              </a>
              <div className="flex gap-4 mt-3">
                {['Instagram', 'LinkedIn', 'Behance'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="font-sans text-[9px] tracking-[0.25em] text-stone/35 hover:text-bone transition-colors duration-300 uppercase"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative px-6 md:px-12 lg:px-16 py-5 border-t border-stone/8 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <span className="font-sans text-[10px] text-stone/25 tracking-wide">
          © {new Date().getFullYear()} Arc Studio. All rights reserved.
        </span>
        <div className="flex items-center gap-6">
          <a href="#" className="font-sans text-[10px] text-stone/25 hover:text-stone/50 transition-colors duration-300 tracking-wide">
            Privacy Policy
          </a>
          <a href="#" className="font-sans text-[10px] text-stone/25 hover:text-stone/50 transition-colors duration-300 tracking-wide">
            Terms of Use
          </a>
        </div>
      </div>
    </footer>
  )
}
