'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const MARQUEE_ITEMS = [
  'Every Corner, A Canvas',
  '·',
  'Every Moment, A Masterpiece',
  '·',
  'Lifestyle Aesthetics',
  '·',
  'Interior Architecture',
  '·',
  'Art Curation',
  '·',
]

export default function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!trackRef.current) return
    const track = trackRef.current
    const totalWidth = track.scrollWidth / 2

    const tween = gsap.to(track, {
      x: -totalWidth,
      duration: 28,
      ease: 'none',
      repeat: -1,
    })

    return () => { tween.kill() }
  }, [])

  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <div className="relative w-full overflow-hidden border-t border-b border-stone/10 py-4 bg-void">
      <div ref={trackRef} className="flex items-center whitespace-nowrap will-change-transform">
        {items.map((item, i) => (
          <span
            key={i}
            className={`mx-6 font-sans uppercase tracking-[0.35em] text-[10px] text-stone/50 ${
              item === '·' ? 'text-gold text-base' : ''
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
