import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { UrgencySection } from "@/components/urgency-section"
import { BenefitsSection } from "@/components/benefits-section"
import { ImageGallery } from "@/components/image-gallery"
import { SpecsTable } from "@/components/specs-table"
import { SocialProofSection } from "@/components/social-proof-section"
import { FAQSection } from "@/components/faq-section"
import { LocationSection } from "@/components/location-section"
import { ContactForm } from "@/components/contact-form"
import { SiteFooter } from "@/components/site-footer"

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="overflow-x-clip">
        <HeroSection />
        <UrgencySection />
        <BenefitsSection />
        <ImageGallery />
        <SpecsTable />
        <SocialProofSection />
        <FAQSection />
        <LocationSection />
        <ContactForm />
      </main>
      <SiteFooter />
    </>
  )
}
