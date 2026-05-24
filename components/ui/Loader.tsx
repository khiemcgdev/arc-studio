'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader() {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    let current = 0
    const total = 100
    const duration = 2400

    const startTime = Date.now()

    const tick = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      current = Math.floor(eased * total)
      setCount(current)

      if (progress < 1) {
        intervalRef.current = setTimeout(tick, 16)
      } else {
        setCount(100)
        setTimeout(() => setDone(true), 400)
      }
    }

    intervalRef.current = setTimeout(tick, 16)
    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current)
    }
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-void"
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] }}
        >
          {/* Top bar */}
          <motion.div
            className="absolute top-0 left-0 h-[1px] bg-stone/30"
            initial={{ scaleX: 0, transformOrigin: 'left' }}
            animate={{ scaleX: count / 100 }}
            transition={{ duration: 0, ease: 'linear' }}
            style={{ width: '100%' }}
          />

          {/* Logo */}
          <div className="overflow-hidden mb-16">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: 0.1 }}
            >
              <span className="font-display text-[13px] tracking-[0.45em] text-bone/60 uppercase">
                Arc Studio
              </span>
            </motion.div>
          </div>

          {/* Counter */}
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: 0.2 }}
            >
              <span className="font-display text-[100px] md:text-[160px] font-light text-bone leading-none tracking-tight tabular-nums">
                {String(count).padStart(2, '0')}
              </span>
            </motion.div>
          </div>

          {/* Loading label */}
          <div className="overflow-hidden mt-8">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: 0.3 }}
            >
              <span className="font-sans text-[10px] tracking-[0.4em] text-stone/50 uppercase">
                Loading Experience
              </span>
            </motion.div>
          </div>

          {/* Curtain wipe exit */}
          <AnimatePresence>
            {done && (
              <motion.div
                className="absolute inset-0 bg-void"
                initial={{ scaleY: 1, transformOrigin: 'top' }}
                animate={{ scaleY: 0 }}
                transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] }}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
