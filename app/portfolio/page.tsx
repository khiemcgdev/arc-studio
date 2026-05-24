import Image from 'next/image'
import Link from 'next/link'
import { projects } from '@/data/projects'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portfolio — Arc Studio',
  description: 'Selected works from Arc Studio — luxury hospitality, residences, restaurants, and cultural spaces across 40 countries.',
}

export default function PortfolioPage() {
  return (
    <div className="bg-void min-h-screen pt-32 md:pt-40">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16">

        {/* Header */}
        <div className="mb-16 md:mb-24">
          <span className="font-sans text-[10px] tracking-[0.45em] text-stone/40 uppercase block mb-4">
            Selected Works
          </span>
          <h1 className="font-display text-[52px] md:text-[80px] lg:text-[100px] font-light text-bone tracking-tight leading-none">
            Portfolio
          </h1>
        </div>

        {/* Projects */}
        <div className="flex flex-col gap-0">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group relative grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-4 md:gap-8 items-center py-7 border-t border-stone/10 hover:border-stone/25 transition-colors duration-500"
            >
              {/* Index + title */}
              <div className="flex items-baseline gap-5">
                <span className="font-sans text-[10px] tracking-[0.3em] text-stone/30 w-6 flex-shrink-0">
                  {project.index}
                </span>
                <h2 className="font-display text-[22px] md:text-[28px] font-light text-bone/70 group-hover:text-bone transition-colors duration-400 tracking-tight">
                  {project.title}
                </h2>
              </div>

              {/* Meta */}
              <div className="flex items-center gap-4 pl-11 md:pl-0">
                <span className="font-sans text-[10px] tracking-[0.25em] text-stone/35 uppercase">
                  {project.category}
                </span>
                <span className="text-stone/20 text-xs">·</span>
                <span className="font-sans text-[10px] tracking-[0.25em] text-stone/30 uppercase">
                  {project.location}
                </span>
              </div>

              {/* Year + Arrow */}
              <div className="flex items-center gap-5 pl-11 md:pl-0">
                <span className="font-sans text-[10px] tracking-[0.25em] text-stone/25">
                  {project.year}
                </span>
                <div className="w-6 h-[1px] bg-stone/20 group-hover:w-10 group-hover:bg-gold transition-all duration-500" />
              </div>

              {/* Hover image preview */}
              <div className="hidden md:block absolute right-16 top-1/2 -translate-y-1/2 w-32 h-20 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <Image
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="128px"
                />
              </div>
            </Link>
          ))}
          {/* Bottom border */}
          <div className="border-t border-stone/10 pt-0" />
        </div>
      </div>
    </div>
  )
}
