import { Scissors, Package, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import materialsImage from "@assets/generated_images/Raw_hat_materials_closeup_63903b10.png";
import handcraftImage from "@assets/generated_images/Artisan_hands_crafting_hat_14a3f5ed.png";
import detailImage from "@assets/generated_images/Finished_hat_detail_closeup_8ac2c96a.png";

const steps = [
  {
    icon: Package,
    title: "Premium Sourcing",
    description:
      "We carefully select the finest materials from around the world—Italian wool felt, Ecuadorian straw, and premium leather—each chosen for its exceptional quality and sustainability.",
    image: materialsImage,
  },
  {
    icon: Scissors,
    title: "Master Craftsmanship",
    description:
      "Our skilled artisans employ traditional techniques passed down through generations, shaping each hat by hand with meticulous attention to detail and precision.",
    image: handcraftImage,
  },
  {
    icon: Sparkles,
    title: "Quality Assurance",
    description:
      "Every piece undergoes rigorous inspection to ensure it meets our exacting standards. From stitching to finishing, we accept nothing less than perfection.",
    image: detailImage,
  },
];

export function Craftsmanship() {
  return (
    <section id="craftsmanship" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-4 tracking-tight"
            data-testid="text-craftsmanship-title"
          >
            The Art of Creation
          </h2>
          <p
            className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            data-testid="text-craftsmanship-subtitle"
          >
            From raw materials to finished masterpiece, every step is a testament to our dedication
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="overflow-hidden hover-elevate transition-all duration-300"
              data-testid={`card-step-${index + 1}`}
            >
              <CardContent className="p-0">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover"
                    data-testid={`img-step-${index + 1}`}
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-md bg-primary/10">
                      <step.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3
                      className="font-serif text-xl sm:text-2xl font-medium text-foreground"
                      data-testid={`text-step-title-${index + 1}`}
                    >
                      {step.title}
                    </h3>
                  </div>
                  <p
                    className="text-sm sm:text-base text-foreground/70 leading-relaxed"
                    data-testid={`text-step-description-${index + 1}`}
                  >
                    {step.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
