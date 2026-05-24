'use client'

import { createContext, useContext, useEffect, useRef, ReactNode } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const LenisContext = createContext<Lenis | null>(null)

export function useLenis() {
  return useContext(LenisContext)
}

export default function SmoothScroller({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(rafCallback)
    gsap.ticker.lagSmoothing(0)

    // Filter out third-party chrome extension errors (like MetaMask)
    // from triggering the Next.js development overlay.
    const handleGlobalError = (event: ErrorEvent) => {
      if (
        event.filename?.includes('chrome-extension://') ||
        event.message?.includes('MetaMask') ||
        event.error?.stack?.includes('chrome-extension://')
      ) {
        event.stopImmediatePropagation()
        event.preventDefault()
      }
    }

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reasonStr = String(event.reason?.stack || event.reason)
      if (reasonStr.includes('chrome-extension://') || reasonStr.includes('MetaMask')) {
        event.stopImmediatePropagation()
        event.preventDefault()
      }
    }

    window.addEventListener('error', handleGlobalError, { capture: true })
    window.addEventListener('unhandledrejection', handleUnhandledRejection, { capture: true })

    return () => {
      lenis.destroy()
      gsap.ticker.remove(rafCallback)
      window.removeEventListener('error', handleGlobalError, { capture: true })
      window.removeEventListener('unhandledrejection', handleUnhandledRejection, { capture: true })
    }
  }, [])

  return <>{children}</>
}
