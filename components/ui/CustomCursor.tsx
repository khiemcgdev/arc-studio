'use client'

import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)

  const springX = useSpring(cursorX, { damping: 28, stiffness: 200, mass: 0.5 })
  const springY = useSpring(cursorY, { damping: 28, stiffness: 200, mass: 0.5 })
  const dotSpringX = useSpring(dotX, { damping: 50, stiffness: 400 })
  const dotSpringY = useSpring(dotY, { damping: 50, stiffness: 400 })
  const scaleValue = useMotionValue(1)
  const scale = useSpring(scaleValue, { damping: 25, stiffness: 300 })

  useEffect(() => {
    if (window.innerWidth < 1024) return

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16)
      cursorY.set(e.clientY - 16)
      dotX.set(e.clientX - 3)
      dotY.set(e.clientY - 3)
    }

    const handleHoverIn = () => scaleValue.set(2.5)
    const handleHoverOut = () => scaleValue.set(1)

    window.addEventListener('mousemove', move)

    const interactives = document.querySelectorAll('a, button, [role="button"]')
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', handleHoverIn)
      el.addEventListener('mouseleave', handleHoverOut)
    })

    return () => {
      window.removeEventListener('mousemove', move)
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverIn)
        el.removeEventListener('mouseleave', handleHoverOut)
      })
    }
  }, [cursorX, cursorY, dotX, dotY, scaleValue])

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-bone/30 pointer-events-none z-[9998] hidden lg:block mix-blend-difference"
        style={{ x: springX, y: springY, scale }}
      />
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-bone pointer-events-none z-[9999] hidden lg:block mix-blend-difference"
        style={{ x: dotSpringX, y: dotSpringY }}
      />
    </>
  )
}
