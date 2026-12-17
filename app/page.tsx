import { Navbar } from '@/components/site/navbar'
import { Hero } from '@/components/site/hero'
import { Services } from '@/components/site/services'
import { Methodology } from '@/components/site/methodology'
import { Comparison } from '@/components/site/comparison'
import { CaseStudies } from '@/components/site/case-studies'
import { Founder } from '@/components/site/founder'
import { Consultation } from '@/components/site/consultation'
import { Footer } from '@/components/site/footer'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Methodology />
        <Comparison />
        <CaseStudies />
        <Founder />
        <Consultation />
      </main>
      <Footer />
    </>
  )
}
