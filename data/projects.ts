export interface Project {
  id: string
  slug: string
  title: string
  subtitle: string
  category: string
  location: string
  year: number
  heroImage: string
  galleryImages: string[]
  description: string
  services: string[]
  featured: boolean
  index: string
}

export const projects: Project[] = [
  {
    id: '01',
    slug: 'grand-metropolitan-hotel',
    title: 'Grand Metropolitan',
    subtitle: 'A Symphony of Space',
    category: 'Luxury Hotel',
    location: 'Hong Kong, China',
    year: 2024,
    heroImage: '/images/hero-lobby.png',
    galleryImages: ['/images/hero-lobby.png', '/images/project-suite.png'],
    description:
      'Where Eastern philosophy meets Western grandeur. Every corner is a canvas, every moment a masterpiece. A 580-key urban sanctuary redefining the language of luxury hospitality.',
    services: ['Interior Architecture', 'FF&E Design', 'Art Curation', 'Lighting Concept'],
    featured: true,
    index: '01',
  },
  {
    id: '02',
    slug: 'aurora-resort-bali',
    title: 'Aurora Resort',
    subtitle: 'Where Sky Meets Earth',
    category: 'Resort & Spa',
    location: 'Bali, Indonesia',
    year: 2024,
    heroImage: '/images/project-pool.png',
    galleryImages: ['/images/project-pool.png', '/images/project-suite.png'],
    description:
      'A meditative sanctuary carved into volcanic landscape. Infinity surfaces dissolve the boundary between architecture and nature in this 120-villa destination retreat.',
    services: ['Interior Design', 'Landscape Integration', 'Spa Design', 'F&B Design'],
    featured: true,
    index: '02',
  },
  {
    id: '03',
    slug: 'palazzo-residences',
    title: 'Palazzo Residences',
    subtitle: 'Crafted for the Rare Few',
    category: 'Ultra-Luxury Residences',
    location: 'Dubai, UAE',
    year: 2023,
    heroImage: '/images/project-suite.png',
    galleryImages: ['/images/project-suite.png', '/images/hero-lobby.png'],
    description:
      'Forty-eight bespoke residences atop the skyline. An ode to precision craftsmanship — where each space is an individual narrative of luxury living.',
    services: ['Residential Design', 'Custom FF&E', 'Art Consultancy', 'Show Suite Design'],
    featured: true,
    index: '03',
  },
  {
    id: '04',
    slug: 'le-jardin-restaurant',
    title: 'Le Jardin',
    subtitle: 'Dining as Theatre',
    category: 'Fine Dining',
    location: 'Singapore',
    year: 2023,
    heroImage: '/images/project-restaurant.png',
    galleryImages: ['/images/project-restaurant.png', '/images/hero-lobby.png'],
    description:
      'A Michelin-starred dining experience wrapped in architectural drama. Organic forms soften the steel and glass while bespoke lighting creates intimacy at every table.',
    services: ['Restaurant Design', 'Lighting Design', 'FF&E', 'Branding Environment'],
    featured: true,
    index: '04',
  },
  {
    id: '05',
    slug: 'the-grand-ballroom',
    title: 'The Grand Ballroom',
    subtitle: 'Opulence Redefined',
    category: 'Event Space',
    location: 'Shanghai, China',
    year: 2023,
    heroImage: '/images/project-ballroom.png',
    galleryImages: ['/images/project-ballroom.png', '/images/project-restaurant.png'],
    description:
      'A cathedral of contemporary celebration. Twenty-four-metre ceilings suspend a constellation of custom crystal while hand-laid marble flows beneath.',
    services: ['Event Space Design', 'Custom Chandelier', 'Acoustics Design', 'AV Integration'],
    featured: true,
    index: '05',
  },
  {
    id: '06',
    slug: 'kyoto-sanctuary',
    title: 'Kyoto Sanctuary',
    subtitle: 'Stillness as Luxury',
    category: 'Boutique Hotel',
    location: 'Kyoto, Japan',
    year: 2022,
    heroImage: '/images/project-suite.png',
    galleryImages: ['/images/project-suite.png', '/images/project-pool.png'],
    description:
      'Wabi-sabi elevated to haute couture. A 38-key retreat where centuries of Japanese craftsmanship are reinterpreted through a contemporary lens of quiet luxury.',
    services: ['Interior Architecture', 'Garden Design', 'Custom Joinery', 'Art Curation'],
    featured: false,
    index: '06',
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
