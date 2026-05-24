import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/sections/Footer'

export const metadata: Metadata = {
  title: 'Services — Arc Studio',
  description: 'Our design disciplines and methodology. We offer architecture, interior design, space planning, lighting consultancy, and bespoke FF&E curation.',
}

const servicesList = [
  {
    number: '01',
    title: 'Architectural Design',
    desc: 'Crafting the primary structure and form of space, ensuring a seamless dialogue between landscape, structure, and interior volume.',
    details: ['Structural Form & Typology', 'Facade Design & Materials', 'Site Masterplanning', 'Environmental Integration'],
  },
  {
    number: '02',
    title: 'Interior Architecture & Design',
    desc: 'Our signature discipline. Designing highly-refined, bespoke interior environments that elevate the sensory experience of hospitality and living.',
    details: ['Spatial Concept & Identity', 'Bespoke Ceiling & Wall Details', 'Premium Finishes Selection', 'Detailed Construction Packages'],
  },
  {
    number: '03',
    title: 'Custom FF&E and Curation',
    desc: 'Creating custom furniture, lighting, and textiles tailored specifically for each project, complemented by curated art pieces sourced worldwide.',
    details: ['Bespoke Furniture Design', 'Lighting Fixture Spec & Sourcing', 'Custom Textile & Rug Development', 'Fine Art Curation & Sourcing'],
  },
  {
    number: '04',
    title: 'Lighting & Atmosphere Design',
    desc: 'Choreographing shadow and light. We build dynamic, theatrical lighting plans that transition seamlessly from day to night.',
    details: ['Architectural Lighting Plans', 'Ambient & Task Lighting Strategy', 'Custom Luminaire Specifications', 'Smart Automation Integration'],
  },
  {
    number: '05',
    title: 'Turnkey Project Direction',
    desc: 'Overseeing projects from inception to completion, working alongside contractors and artisans to ensure absolute fidelity to the original vision.',
    details: ['Design Supervision & Audits', 'Site Construction Inspections', 'Material Procurement Oversight', 'Handover & Final Styling'],
  },
]

export default function ServicesPage() {
  return (
    <div className="bg-void min-h-screen pt-32 md:pt-40">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Header */}
        <div className="mb-20 md:mb-32">
          <span className="font-sans text-[10px] tracking-[0.45em] text-stone/40 uppercase block mb-4">
            Disciplines
          </span>
          <h1 className="font-display text-[52px] md:text-[80px] lg:text-[100px] font-light text-bone tracking-tight leading-none mb-6">
            Services
          </h1>
          <div className="w-full h-[1px] bg-stone/10 mt-12" />
        </div>

        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 mb-28 md:mb-40">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[26px] md:text-[34px] font-light text-bone leading-tight">
              An uncompromising commitment to <span className="text-gold">structural clarity</span> and tactile emotional warmth.
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-between">
            <p className="font-sans text-[14px] md:text-[15px] text-stone/55 leading-[1.8] max-w-xl">
              We design holistically. Rather than separating the architectural envelope from the final touch of a curated object, we view every element as a notes in a single symphony. Our services scale from initial masterplanning to the final placement of bespoke items.
            </p>
          </div>
        </div>

        {/* Services List */}
        <div className="flex flex-col mb-32 md:mb-44">
          {servicesList.map((service, i) => (
            <div 
              key={i} 
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 border-t border-stone/10 first:border-t-0 hover:bg-white/[0.01] transition-colors duration-500 px-2"
            >
              {/* Number */}
              <div className="lg:col-span-1">
                <span className="font-sans text-[12px] tracking-[0.2em] text-gold/70 font-medium">
                  {service.number}
                </span>
              </div>
              
              {/* Title & Desc */}
              <div className="lg:col-span-6 pr-4">
                <h3 className="font-display text-[24px] md:text-[30px] font-light text-bone mb-4">
                  {service.title}
                </h3>
                <p className="font-sans text-[14px] text-stone/50 leading-[1.8] max-w-md">
                  {service.desc}
                </p>
              </div>

              {/* Details / Capabilities */}
              <div className="lg:col-span-5 flex flex-col justify-end">
                <span className="font-sans text-[9px] tracking-[0.3em] text-stone/30 uppercase block mb-4">
                  Core Capabilities
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-[3px] h-[3px] rounded-full bg-gold/50" />
                      <span className="font-sans text-[12px] text-stone/45">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <div className="border-t border-stone/10" />
        </div>

        {/* Call to Action */}
        <div className="bg-iron/10 border border-stone/10 p-10 md:p-16 mb-28 md:mb-40 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h3 className="font-display text-[28px] md:text-[36px] font-light text-bone mb-3">
              Have a project in mind?
            </h3>
            <p className="font-sans text-[13px] text-stone/50 max-w-lg">
              Let&apos;s build something inevitable. Contact our global commissions team to explore a partnership.
            </p>
          </div>
          <Link 
            href="/contact"
            className="group inline-flex items-center gap-4 bg-bone text-void px-6 py-4.5 text-[10px] tracking-[0.35em] uppercase hover:bg-gold hover:text-void transition-all duration-500 font-medium"
          >
            <span>Initiate Project</span>
            <div className="w-5 h-[1px] bg-void group-hover:w-8 transition-all duration-500" />
          </Link>
        </div>

      </div>
      <Footer />
    </div>
  )
}
