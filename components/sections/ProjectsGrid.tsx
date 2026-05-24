'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { featuredProjects } from '@/data/projects'

export default function ProjectsGrid() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-10% 0px' })
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <section ref={sectionRef} className="relative w-full bg-void py-24 md:py-36">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16">

        {/* Section header */}
        <motion.div
          className="flex items-baseline justify-between mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] }}
        >
          <div>
            <span className="font-sans text-[10px] tracking-[0.45em] text-stone/40 uppercase block mb-3">
              Selected Works
            </span>
            <h2 className="font-display text-[36px] md:text-[48px] font-light text-bone tracking-tight">
              Portfolio
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="hidden md:flex items-center gap-3 group"
          >
            <span className="font-sans text-[10px] tracking-[0.3em] text-stone/50 uppercase group-hover:text-bone transition-colors duration-300">
              View All
            </span>
            <div className="w-8 h-[1px] bg-stone/30 group-hover:w-14 group-hover:bg-bone transition-all duration-500" />
          </Link>
        </motion.div>

        {/* Asymmetric project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {featuredProjects.map((project, i) => {
            const isLarge = i === 0 || i === 3
            return (
              <motion.div
                key={project.id}
                className={`relative overflow-hidden group cursor-pointer ${
                  isLarge ? 'md:col-span-2 lg:col-span-2' : ''
                } ${i === 0 ? 'aspect-[16/9]' : 'aspect-[4/5]'}`}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: i * 0.1 }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <Link href={`/projects/${project.slug}`}>
                  {/* Image */}
                  <div className="absolute inset-0 overflow-hidden">
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      className={`object-cover transition-transform duration-[1800ms] ease-out ${
                        hoveredId === project.id ? 'scale-105' : 'scale-100'
                      }`}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>

                  {/* Base overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-void/10 to-transparent" />

                  {/* Hover overlay */}
                  <motion.div
                    className="absolute inset-0 bg-void/60"
                    animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                    transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] }}
                  />

                  {/* Index */}
                  <div className="absolute top-5 left-5">
                    <span className="font-sans text-[9px] tracking-[0.4em] text-bone/40 uppercase">
                      {project.index}
                    </span>
                  </div>

                  {/* Category */}
                  <motion.div
                    className="absolute top-5 right-5"
                    animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                  >
                    <span className="font-sans text-[9px] tracking-[0.35em] text-bone/60 uppercase">
                      {project.category}
                    </span>
                  </motion.div>

                  {/* Title block — always visible */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                    <p className="font-sans text-[9px] tracking-[0.35em] text-stone/50 uppercase mb-2">
                      {project.location}
                    </p>
                    <h3 className="font-display text-[22px] md:text-[28px] font-light text-bone leading-tight">
                      {project.title}
                    </h3>

                    {/* Hover CTA */}
                    <motion.div
                      className="flex items-center gap-3 mt-3 overflow-hidden"
                      animate={{ height: hoveredId === project.id ? 'auto' : 0, opacity: hoveredId === project.id ? 1 : 0 }}
                      transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] }}
                    >
                      <span className="font-sans text-[9px] tracking-[0.35em] text-gold uppercase">
                        View Project
                      </span>
                      <div className="w-6 h-[1px] bg-gold" />
                    </motion.div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* Mobile view all */}
        <div className="flex justify-center mt-12 md:hidden">
          <Link href="/portfolio" className="flex items-center gap-4 group">
            <span className="font-sans text-[10px] tracking-[0.35em] text-stone/50 uppercase group-hover:text-bone transition-colors duration-300">
              View All Projects
            </span>
            <div className="w-8 h-[1px] bg-stone/30 group-hover:w-14 group-hover:bg-bone transition-all duration-500" />
          </Link>
        </div>
      </div>
    </section>
  )
}
