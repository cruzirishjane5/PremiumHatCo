import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Hero_lifestyle_hat_photography_356950da.png";

export function Hero() {
  const scrollToGallery = () => {
    const element = document.getElementById("gallery");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white mb-6 tracking-tight"
          data-testid="text-hero-title"
        >
          Timeless Elegance,
          <br />
          Handcrafted Excellence
        </h1>
        <p
          className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 sm:mb-12 font-light max-w-2xl mx-auto leading-relaxed"
          data-testid="text-hero-subtitle"
        >
          Discover premium hats crafted with meticulous attention to detail, using only the
          finest materials from around the world
        </p>
        <Button
          size="lg"
          onClick={scrollToGallery}
          className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 text-base sm:text-lg px-8 py-6 h-auto"
          data-testid="button-explore"
        >
          Explore Collection
        </Button>
      </div>

      <button
        onClick={scrollToGallery}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 hover:text-white transition-colors animate-bounce"
        data-testid="button-scroll-down"
      >
        <ChevronDown className="h-8 w-8" />
      </button>
    </section>
  );
}
