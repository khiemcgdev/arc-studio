import type { Metadata } from 'next'
import Footer from '@/components/sections/Footer'

export const metadata: Metadata = {
  title: 'Contact — Arc Studio',
  description: 'Inquire about global design commissions. Get in touch with our offices in Hong Kong, Singapore, London, and Dubai.',
}

const officesData = [
  {
    city: 'Hong Kong',
    address: 'Suite 3801, One Exchange Square, 8 Connaught Place, Central',
    phone: '+852 2810 8888',
    email: 'hk@arc-studio.com',
  },
  {
    city: 'Singapore',
    address: 'Marina Bay Financial Centre, Tower 3, 12 Marina Boulevard',
    phone: '+65 6808 6000',
    email: 'sg@arc-studio.com',
  },
  {
    city: 'London',
    address: '30 St Mary Axe (The Gherkin), London EC3A 8EP',
    phone: '+44 20 7071 5000',
    email: 'ldn@arc-studio.com',
  },
  {
    city: 'Dubai',
    address: 'The Gate District, East Wing, Dubai International Financial Centre',
    phone: '+971 4 362 2222',
    email: 'dxb@arc-studio.com',
  },
]

export default function ContactPage() {
  return (
    <div className="bg-void min-h-screen pt-32 md:pt-40">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Header */}
        <div className="mb-20 md:mb-32">
          <span className="font-sans text-[10px] tracking-[0.45em] text-stone/40 uppercase block mb-4">
            Commissions &amp; Locations
          </span>
          <h1 className="font-display text-[52px] md:text-[80px] lg:text-[100px] font-light text-bone tracking-tight leading-none mb-6">
            Contact
          </h1>
          <div className="w-full h-[1px] bg-stone/10 mt-12" />
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-32 md:mb-44">
          
          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <span className="font-sans text-[10px] tracking-[0.45em] text-stone/40 uppercase block mb-8">
              New Commission Inquiry
            </span>
            <form className="flex flex-col gap-8 md:gap-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-sans text-[9px] tracking-[0.3em] text-stone/40 uppercase">
                    Your Name *
                  </label>
                  <input 
                    type="text" 
                    id="name"
                    required
                    className="bg-transparent border-b border-stone/20 focus:border-gold outline-none py-3 text-[14px] text-bone font-sans transition-colors duration-300"
                    placeholder="E.g., Alexander Mercer"
                  />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-sans text-[9px] tracking-[0.3em] text-stone/40 uppercase">
                    Email Address *
                  </label>
                  <input 
                    type="email" 
                    id="email"
                    required
                    className="bg-transparent border-b border-stone/20 focus:border-gold outline-none py-3 text-[14px] text-bone font-sans transition-colors duration-300"
                    placeholder="E.g., alexander@firm.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label htmlFor="project-type" className="font-sans text-[9px] tracking-[0.3em] text-stone/40 uppercase">
                    Project Type
                  </label>
                  <input 
                    type="text" 
                    id="project-type"
                    className="bg-transparent border-b border-stone/20 focus:border-gold outline-none py-3 text-[14px] text-bone font-sans transition-colors duration-300"
                    placeholder="E.g., Luxury Resort, Residential"
                  />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label htmlFor="location" className="font-sans text-[9px] tracking-[0.3em] text-stone/40 uppercase">
                    Project Location
                  </label>
                  <input 
                    type="text" 
                    id="location"
                    className="bg-transparent border-b border-stone/20 focus:border-gold outline-none py-3 text-[14px] text-bone font-sans transition-colors duration-300"
                    placeholder="E.g., Kyoto, Japan"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-sans text-[9px] tracking-[0.3em] text-stone/40 uppercase">
                  Project Brief &amp; Scope *
                </label>
                <textarea 
                  id="message"
                  required
                  rows={4}
                  className="bg-transparent border-b border-stone/20 focus:border-gold outline-none py-3 text-[14px] text-bone font-sans transition-colors duration-300 resize-none"
                  placeholder="Describe your vision and timeline..."
                />
              </div>

              <div className="mt-4">
                <button 
                  type="submit" 
                  className="group inline-flex items-center gap-4 bg-bone text-void px-8 py-4 text-[10px] tracking-[0.35em] uppercase hover:bg-gold hover:text-void transition-all duration-500 font-medium cursor-none"
                >
                  <span>Submit Inquiry</span>
                  <div className="w-5 h-[1px] bg-void group-hover:w-8 transition-all duration-500" />
                </button>
              </div>
            </form>
          </div>

          {/* Offices List */}
          <div className="lg:col-span-5 flex flex-col gap-14">
            <div>
              <span className="font-sans text-[10px] tracking-[0.45em] text-stone/40 uppercase block mb-8">
                Global Offices
              </span>
              <div className="flex flex-col gap-10">
                {officesData.map((office, idx) => (
                  <div key={idx} className="flex flex-col gap-2 border-l border-stone/10 pl-6">
                    <h3 className="font-display text-[20px] font-light text-bone">{office.city}</h3>
                    <p className="font-sans text-[12px] text-stone/50 leading-relaxed max-w-xs">{office.address}</p>
                    <div className="flex flex-col gap-0.5 mt-2">
                      <a href={`tel:${office.phone.replace(/\s+/g, '')}`} className="font-sans text-[11px] text-stone/40 hover:text-gold transition-colors">
                        {office.phone}
                      </a>
                      <a href={`mailto:${office.email}`} className="font-sans text-[11px] text-stone/40 hover:text-gold transition-colors">
                        {office.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
      <Footer />
    </div>
  )
}
