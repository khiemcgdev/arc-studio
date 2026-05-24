'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { projects } from '@/data/projects'
import type { Project } from '@/data/projects'

const editorialProjects = projects.slice(0, 3)

export default function Editorial() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-10% 0px' })

  return (
    <section ref={sectionRef} className="relative w-full bg-void py-24 md:py-36 lg:py-44">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16">

        {/* Section header */}
        <motion.div
          className="mb-20 md:mb-28"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] }}
        >
          <span className="font-sans text-[10px] tracking-[0.45em] text-stone/40 uppercase block mb-4">
            Featured Work
          </span>
          <h2 className="font-display text-[36px] md:text-[52px] lg:text-[64px] font-light text-bone tracking-tight leading-tight max-w-2xl">
            Where architecture<br />
            <span className="text-stone/40">becomes emotion.</span>
          </h2>
        </motion.div>

        {/* Alternating editorial rows */}
        <div className="flex flex-col gap-28 md:gap-36 lg:gap-44">
          {editorialProjects.map((project, i) => (
            <EditorialRow key={project.id} project={project} reversed={i % 2 !== 0} />
          ))}
        </div>
      </div>
    </section>
  )
}

function EditorialRow({ project, reversed }: { project: Project; reversed: boolean }) {
  const rowRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(rowRef, { once: true, margin: '-10% 0px' })
  const { scrollYProgress } = useScroll({ target: rowRef, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])

  return (
    <div
      ref={rowRef}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
        reversed ? 'lg:[&>*:first-child]:order-2' : ''
      }`}
    >
      {/* Image block */}
      <motion.div
        className="relative overflow-hidden"
        style={{ aspectRatio: reversed ? '4/5' : '3/4' }}
        initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
        animate={isInView ? { opacity: 1, clipPath: 'inset(0% 0 0 0)' } : {}}
        transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: 0.1 }}
      >
        <motion.div className="absolute inset-0" style={{ y: imageY }}>
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            className="object-cover scale-110"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-void/40 to-transparent" />

        {/* Floating index */}
        <div className="absolute top-6 left-6">
          <span className="font-display text-[60px] md:text-[80px] font-light text-bone/10 leading-none">
            {project.index}
          </span>
        </div>
      </motion.div>

      {/* Text block */}
      <div className={`flex flex-col justify-center ${reversed ? 'lg:pr-8' : 'lg:pl-8'}`}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, ease: [0.76, 0, 0.24, 1] as [number,number,number,number], delay: 0.25 }}
        >
          {/* Category & location */}
          <div className="flex items-center gap-4 mb-6">
            <span className="font-sans text-[9px] tracking-[0.4em] text-gold/70 uppercase">
              {project.category}
            </span>
            <div className="w-6 h-[1px] bg-stone/20" />
            <span className="font-sans text-[9px] tracking-[0.4em] text-stone/40 uppercase">
              {project.location}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-display text-[36px] md:text-[48px] lg:text-[56px] font-light text-bone leading-tight tracking-tight mb-6">
            {project.title}
          </h3>

          {/* Subtitle */}
          <p className="font-display text-[18px] md:text-[22px] font-light text-stone/50 italic mb-8 leading-relaxed">
            {project.subtitle}
          </p>

          {/* Description */}
          <p className="font-sans text-[14px] text-stone/55 leading-[1.85] mb-10 max-w-md">
            {project.description}
          </p>

          {/* Services */}
          <div className="flex flex-wrap gap-2 mb-10">
            {project.services.map((s: string) => (
              <span
                key={s}
                className="font-sans text-[9px] tracking-[0.25em] text-stone/40 uppercase border border-stone/15 px-3 py-1.5"
              >
                {s}
              </span>
            ))}
          </div>

          {/* CTA */}
          <Link
            href={`/projects/${project.slug}`}
            className="group inline-flex items-center gap-4"
          >
            <span className="font-sans text-[10px] tracking-[0.35em] text-bone/70 uppercase group-hover:text-bone transition-colors duration-300">
              View Project
            </span>
            <div className="w-10 h-[1px] bg-stone/30 group-hover:w-20 group-hover:bg-gold transition-all duration-500" />
            <span className="font-sans text-[9px] tracking-[0.2em] text-stone/30 group-hover:text-gold transition-colors duration-300">
              {project.year}
            </span>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
