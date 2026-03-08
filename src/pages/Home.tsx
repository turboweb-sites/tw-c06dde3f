import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import Gallery from '../components/Gallery'
import Process from '../components/Process'
import Testimonials from '../components/Testimonials'
import Pricing from '../components/Pricing'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Header />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Process />
      <Pricing />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}
