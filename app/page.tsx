import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import MarqueeStrip from '../components/MarqueeStrip'
import Stats from '../components/Stats'
import Services from '../components/Services'
import Process from '../components/Process'
import Testimonials from '../components/Testimonials'
import CtaSection from '../components/CtaSection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main className="bg-axon-bg min-h-screen">
      <Navbar />
      <Hero />
      <MarqueeStrip />
      <Stats />
      <Services />
      <Process />
      <Testimonials />
      <CtaSection />
      <Footer />
    </main>
  )
}