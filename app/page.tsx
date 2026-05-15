'use client'

import { useState } from 'react'
import Navbar          from '@/components/Navbar'
import Hero            from '@/components/Hero'
import ObjectionBreaker from '@/components/ObjectionBreaker'
import Services        from '@/components/Services'
import Simulator       from '@/components/Simulator'
import HowItWorks      from '@/components/HowItWorks'
import WhyCasaIQ       from '@/components/WhyCasaIQ'
import ContactForm     from '@/components/ContactForm'
import Footer          from '@/components/Footer'

export default function HomePage() {
  const [preSelectedService, setPreSelectedService] = useState('')

  const handleRequestVisit = (service: string) => {
    setPreSelectedService(service)
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ObjectionBreaker />
        <Services />
        <Simulator onRequestVisit={handleRequestVisit} />
        <HowItWorks />
        <WhyCasaIQ />
        <ContactForm preSelectedService={preSelectedService} />
      </main>
      <Footer />
    </>
  )
}
