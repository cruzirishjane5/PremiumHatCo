import { Product } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card
      className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 group"
      data-testid={`card-product-${product.id}`}
    >
      <CardContent className="p-0">
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            data-testid={`img-product-${product.id}`}
          />
        </div>
        <div className="p-6 space-y-3">
          <div className="space-y-1">
            <h3
              className="font-serif text-xl sm:text-2xl font-medium text-foreground"
              data-testid={`text-product-name-${product.id}`}
            >
              {product.name}
            </h3>
            <p
              className="text-sm text-muted-foreground"
              data-testid={`text-product-material-${product.id}`}
            >
              {product.material}
            </p>
          </div>
          <p
            className="text-lg sm:text-xl font-semibold text-foreground"
            data-testid={`text-product-price-${product.id}`}
          >
            ${product.price}
          </p>
          <p
            className="text-sm text-foreground/70 line-clamp-2 leading-relaxed"
            data-testid={`text-product-description-${product.id}`}
          >
            {product.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
