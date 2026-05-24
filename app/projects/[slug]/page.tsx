import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '@/data/projects'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug)
  if (!project) return {}
  return {
    title: `${project.title} — Arc Studio`,
    description: project.description,
  }
}

export default function ProjectPage({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug)
  if (!project) notFound()

  return (
    <div className="bg-void min-h-screen">
      {/* Hero */}
      <div className="relative h-screen w-full overflow-hidden">
        <Image
          src={project.heroImage}
          alt={project.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-void/20 to-transparent" />
        <div className="grain-overlay opacity-20" />

        {/* Back link */}
        <div className="absolute top-24 left-6 md:left-16">
          <Link
            href="/"
            className="inline-flex items-center gap-3 group"
          >
            <div className="w-6 h-[1px] bg-bone/40 group-hover:w-10 group-hover:bg-bone transition-all duration-500" />
            <span className="font-sans text-[10px] tracking-[0.35em] text-bone/50 uppercase group-hover:text-bone transition-colors duration-300">
              Back
            </span>
          </Link>
        </div>

        {/* Hero content */}
        <div className="absolute bottom-0 left-0 right-0 px-6 md:px-16 pb-16 md:pb-24">
          <span className="font-sans text-[9px] tracking-[0.4em] text-gold/70 uppercase block mb-4">
            {project.category} — {project.location} — {project.year}
          </span>
          <h1 className="font-display text-[52px] sm:text-[72px] md:text-[96px] lg:text-[120px] font-light text-bone leading-[0.9] tracking-tight mb-4">
            {project.title}
          </h1>
          <p className="font-display text-[20px] md:text-[28px] font-light text-stone/60 italic">
            {project.subtitle}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-24 md:mb-36">
          {/* Description */}
          <div>
            <span className="font-sans text-[10px] tracking-[0.45em] text-stone/40 uppercase block mb-6">
              Project Overview
            </span>
            <p className="font-display text-[22px] md:text-[28px] font-light text-bone/80 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Services */}
          <div>
            <span className="font-sans text-[10px] tracking-[0.45em] text-stone/40 uppercase block mb-6">
              Services
            </span>
            <div className="flex flex-col gap-3">
              {project.services.map((service, i) => (
                <div key={i} className="flex items-center gap-4 py-3 border-b border-stone/10">
                  <span className="font-sans text-[10px] tracking-[0.3em] text-stone/30 w-6">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-sans text-[13px] text-stone/60 tracking-wide">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {project.galleryImages.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden ${i === 0 ? 'aspect-[16/9] md:col-span-2' : 'aspect-[4/3]'}`}
            >
              <Image
                src={img}
                alt={`${project.title} — ${i + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-[1800ms] ease-out"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>

        {/* Next project */}
        <div className="mt-24 md:mt-36 border-t border-stone/10 pt-14">
          <Link href="/portfolio" className="group inline-flex items-center gap-6">
            <span className="font-sans text-[10px] tracking-[0.4em] text-stone/40 uppercase group-hover:text-bone transition-colors duration-300">
              View All Projects
            </span>
            <div className="w-10 h-[1px] bg-stone/30 group-hover:w-24 group-hover:bg-gold transition-all duration-700" />
          </Link>
        </div>
      </div>
    </div>
  )
}
