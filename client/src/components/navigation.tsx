import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <button
            onClick={() => scrollToSection("hero")}
            className="font-serif text-xl sm:text-2xl font-light tracking-tight text-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md transition-colors"
            data-testid="link-home"
          >
            Atelier Chapeau
          </button>

          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("gallery")}
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              data-testid="link-gallery"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection("story")}
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              data-testid="link-story"
            >
              Story
            </button>
            <button
              onClick={() => scrollToSection("craftsmanship")}
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              data-testid="link-craftsmanship"
            >
              Craftsmanship
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              data-testid="link-contact"
            >
              Contact
            </button>
          </nav>

          <Button
            size="icon"
            variant="ghost"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden"
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-background/98 backdrop-blur-md border-b border-border">
          <nav className="flex flex-col gap-1 px-4 py-4">
            <button
              onClick={() => scrollToSection("gallery")}
              className="text-left py-3 px-4 text-sm font-medium text-foreground/80 hover:text-foreground hover-elevate active-elevate-2 rounded-md transition-colors"
              data-testid="link-gallery-mobile"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection("story")}
              className="text-left py-3 px-4 text-sm font-medium text-foreground/80 hover:text-foreground hover-elevate active-elevate-2 rounded-md transition-colors"
              data-testid="link-story-mobile"
            >
              Story
            </button>
            <button
              onClick={() => scrollToSection("craftsmanship")}
              className="text-left py-3 px-4 text-sm font-medium text-foreground/80 hover:text-foreground hover-elevate active-elevate-2 rounded-md transition-colors"
              data-testid="link-craftsmanship-mobile"
            >
              Craftsmanship
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-left py-3 px-4 text-sm font-medium text-foreground/80 hover:text-foreground hover-elevate active-elevate-2 rounded-md transition-colors"
              data-testid="link-contact-mobile"
            >
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
