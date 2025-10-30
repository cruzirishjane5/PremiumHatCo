import { Hero } from "@/components/hero";
import { Navigation } from "@/components/navigation";
import { ProductGallery } from "@/components/product-gallery";
import { AboutBrand } from "@/components/about-brand";
import { Craftsmanship } from "@/components/craftsmanship";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <ProductGallery />
      <AboutBrand />
      <Craftsmanship />
      <ContactSection />
      <Footer />
    </div>
  );
}
