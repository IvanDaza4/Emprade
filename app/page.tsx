import { HeroSection } from "@/components/hero-section"
import { ValueProposition } from "@/components/value-proposition"
import { ServicesSection } from "@/components/services-section"
import { ProcessSection } from "@/components/process-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { UrgencySection } from "@/components/urgency-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ValueProposition />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <UrgencySection />
      <ContactSection />
      <Footer />
    </main>
  )
}
