'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { navigation } from '@/data/navigation'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const menuVariants = {
    closed: { clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] } },
    open: { clipPath: 'inset(0 0 0% 0)', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] } },
  }

  const linkVariants = {
    closed: { y: 60, opacity: 0 },
    open: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: 0.15 + i * 0.07 },
    }),
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled ? 'border-b border-stone/10 backdrop-blur-md bg-void/60' : ''
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-12 lg:px-16 h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="relative z-50">
            <span className={`font-display text-[11px] tracking-[0.45em] uppercase font-normal transition-colors duration-500 ${menuOpen ? 'text-void' : 'text-bone'}`}>
              Arc Studio
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-10">
            {navigation.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-[10px] tracking-[0.3em] uppercase text-stone hover:text-bone transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="relative z-50 flex flex-col gap-[5px] w-6 h-5 justify-center group"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-[1px] w-full transition-all duration-500 origin-center ${
                menuOpen
                  ? 'bg-void rotate-45 translate-y-[3px]'
                  : 'bg-bone group-hover:w-3/4'
              }`}
            />
            <span
              className={`block h-[1px] transition-all duration-500 ${
                menuOpen ? 'bg-void w-full -rotate-45 -translate-y-[3px]' : 'bg-bone w-3/4 ml-auto group-hover:w-full'
              }`}
            />
          </button>
        </div>
      </header>

      {/* Fullscreen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="fullscreen-menu"
            className="fixed inset-0 z-40 bg-bone flex flex-col"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <div className="flex flex-col justify-center flex-1 px-8 md:px-16 lg:px-24 pt-24">
              {/* Menu Links */}
              <nav className="flex flex-col gap-1 mb-16">
                {navigation.menuLinks.map((link, i) => (
                  <div key={link.href} className="overflow-hidden border-b border-iron/10 py-4">
                    <motion.div
                      custom={i}
                      variants={linkVariants}
                      initial="closed"
                      animate="open"
                      exit="closed"
                      className="flex items-baseline justify-between group"
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="font-display text-[42px] md:text-[64px] lg:text-[80px] font-light text-void leading-none tracking-tight hover:translate-x-3 transition-transform duration-500"
                      >
                        {link.label}
                      </Link>
                      <span className="font-sans text-[10px] tracking-[0.3em] text-iron/40 uppercase hidden md:block">
                        {link.index}
                      </span>
                    </motion.div>
                  </div>
                ))}
              </nav>

              {/* Bottom row */}
              <motion.div
                className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div>
                  <p className="font-sans text-[10px] tracking-[0.3em] text-iron/50 uppercase mb-2">Location</p>
                  <p className="font-sans text-sm text-iron/70">Hong Kong · Singapore · London · Dubai</p>
                </div>
                <div className="text-right">
                  <p className="font-sans text-[10px] tracking-[0.3em] text-iron/50 uppercase mb-2">Contact</p>
                  <a href="mailto:studio@arc.com" className="font-sans text-sm text-iron/70 hover:text-iron transition-colors">
                    studio@arc.com
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
