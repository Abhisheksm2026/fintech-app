import { useState } from 'react'
import useLenis from './hooks/useLenis.js'
import Cursor from './components/Cursor.jsx'
import Preloader from './components/Preloader.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import KeyFacts from './sections/KeyFacts.jsx'
import Platform from './sections/Platform.jsx'
import Security from './sections/Security.jsx'
import Testimonials from './sections/Testimonials.jsx'
import CTA from './sections/CTA.jsx'
import Footer from './sections/Footer.jsx'

export default function App() {
  const [loading, setLoading] = useState(true)
  useLenis()

  return (
    <>
      {loading && <Preloader onDone={() => setLoading(false)} />}
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <KeyFacts />
        <Platform />
        <Security />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
