import workshopImage from "@assets/generated_images/Hat_craftsmanship_workshop_scene_eaf8caa7.png";

export function AboutBrand() {
  return (
    <section id="story" className="py-20 sm:py-24 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <img
              src={workshopImage}
              alt="Artisan workshop"
              className="w-full h-auto rounded-md"
              data-testid="img-workshop"
            />
          </div>

          <div className="order-1 lg:order-2 space-y-6">
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-foreground tracking-tight"
              data-testid="text-about-title"
            >
              A Legacy of Excellence
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-foreground/80 leading-relaxed">
              <p data-testid="text-about-p1">
                Founded in the heart of European craftsmanship tradition, Atelier Chapeau
                represents the perfect marriage of time-honored techniques and contemporary
                design sensibilities.
              </p>
              <p data-testid="text-about-p2">
                Our journey began with a simple belief: that a hat is more than an accessory—it's
                an expression of personal style, a mark of distinction, and a companion through
                life's moments.
              </p>
              <blockquote className="border-l-4 border-primary pl-6 py-2 italic font-serif text-xl sm:text-2xl font-light text-foreground/90">
                "Every hat tells a story. We craft them with the care they deserve."
              </blockquote>
              <p data-testid="text-about-p3">
                Each piece in our collection is meticulously handcrafted by master artisans who
                have dedicated their lives to perfecting their craft. We source only the finest
                materials from sustainable suppliers around the world, ensuring that every hat
                meets our exacting standards of quality and beauty.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
