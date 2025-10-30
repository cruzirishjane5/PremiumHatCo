import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-card-border py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3
              className="font-serif text-xl font-medium text-foreground mb-4"
              data-testid="text-footer-about"
            >
              About Atelier Chapeau
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium handcrafted hats made with the finest materials and traditional techniques.
              Each piece is a unique expression of artisan excellence.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl font-medium text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#gallery"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-footer-gallery"
                >
                  Shop Collection
                </a>
              </li>
              <li>
                <a
                  href="#story"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-footer-story"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#craftsmanship"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-footer-craftsmanship"
                >
                  Craftsmanship
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-footer-contact"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl font-medium text-foreground mb-4">
              Connect With Us
            </h3>
            <div className="flex gap-4 mb-4">
              <a
                href="#"
                className="p-2 rounded-md bg-muted hover-elevate active-elevate-2 transition-colors"
                data-testid="link-instagram"
              >
                <Instagram className="h-5 w-5 text-foreground" />
              </a>
              <a
                href="#"
                className="p-2 rounded-md bg-muted hover-elevate active-elevate-2 transition-colors"
                data-testid="link-facebook"
              >
                <Facebook className="h-5 w-5 text-foreground" />
              </a>
              <a
                href="#"
                className="p-2 rounded-md bg-muted hover-elevate active-elevate-2 transition-colors"
                data-testid="link-twitter"
              >
                <Twitter className="h-5 w-5 text-foreground" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              Handcrafted in Florence, Italy
              <br />
              Since 1987
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-card-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            © 2025 Atelier Chapeau. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-privacy"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-terms"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
