import { CatalogueSection } from "@/components/catalogue-section";
import { ContactSection } from "@/components/contact-section";
import { ProductCatalogue } from "@/components/product-catalogue";
import { HeroSection } from "@/components/hero-section";
import { ServicesSection } from "@/components/services-section";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <CatalogueSection />
      <ProductCatalogue />
      <ServicesSection />
      <ContactSection />
    </main>
  );
}
