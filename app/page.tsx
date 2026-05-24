import Hero from '@/components/sections/Hero'
import Marquee from '@/components/sections/Marquee'
import Philosophy from '@/components/sections/Philosophy'
import ProjectsGrid from '@/components/sections/ProjectsGrid'
import StudioNumbers from '@/components/sections/StudioNumbers'
import FeaturedProject from '@/components/sections/FeaturedProject'
import Editorial from '@/components/sections/Editorial'
import Gallery from '@/components/sections/Gallery'
import Awards from '@/components/sections/Awards'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Philosophy />
      <ProjectsGrid />
      <StudioNumbers />
      <FeaturedProject />
      <Editorial />
      <Gallery />
      <Awards />
      <Footer />
    </>
  )
}
