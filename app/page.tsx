import { TopBar } from "@/components/top-bar"
import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { CollectionSection } from "@/components/collection-section"
import { BestSellersSection } from "@/components/best-sellers-section"
import { HowToBuySection } from "@/components/how-to-buy-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { AboutSection } from "@/components/about-section"
import { LocationSection } from "@/components/location-section"
import { SiteFooter } from "@/components/site-footer"
import { WhatsAppFab } from "@/components/whatsapp-fab"

export default function Home() {
  return (
    <>
      <TopBar />
      <SiteHeader />
      <main>
        <HeroSection />
        <CollectionSection />
        <BestSellersSection />
        <HowToBuySection />
        <TestimonialsSection />
        <AboutSection />
        <LocationSection />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </>
  )
}
