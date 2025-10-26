import Hero from '@/components/Hero'
import Problems from '@/components/Problems'
import Solution from '@/components/Solution'
import Results from '@/components/Results'
import Plans from '@/components/Plans'
import Features from '@/components/Features'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#EDEAE6]">
      <Hero />
      <Problems />
      <Solution />
      <Results />
      <Plans />
      <Features />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}