import { type Product, type InsertProduct, type Inquiry, type InsertInquiry } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  getInquiries(): Promise<Inquiry[]>;
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private inquiries: Map<string, Inquiry>;

  constructor() {
    this.products = new Map();
    this.inquiries = new Map();
    this.initializeProducts();
  }

  private initializeProducts() {
    const initialProducts: Omit<Product, 'id'>[] = [
      {
        name: "The Riviera",
        category: "Fedoras",
        price: "285.00",
        material: "Italian Wool Felt",
        description: "A timeless wide-brim fedora crafted from premium Italian wool felt. Features a grosgrain ribbon band and exceptional attention to detail.",
        features: ["Hand-blocked felt", "Grosgrain ribbon", "Water-resistant", "Packable"],
        imageUrl: "/attached_assets/generated_images/Luxury_camel_fedora_hat_9c490e3d.png"
      },
      {
        name: "Monaco Noir",
        category: "Wide-Brim",
        price: "325.00",
        material: "Ecuadorian Straw",
        description: "Elegant black panama hat with a sophisticated wide brim. Perfect for summer elegance and sun protection.",
        features: ["Toquilla straw", "Grosgrain band", "UPF 50+ protection", "Handwoven"],
        imageUrl: "/attached_assets/generated_images/Black_panama_straw_hat_8dd60a0d.png"
      },
      {
        name: "Parisian Chic",
        category: "Seasonal",
        price: "195.00",
        material: "Premium Wool",
        description: "A classic beret in luxurious cream wool. Soft, comfortable, and endlessly stylish for cooler seasons.",
        features: ["100% wool", "Soft lining", "One size fits most", "Hand-finished"],
        imageUrl: "/attached_assets/generated_images/Cream_wool_beret_hat_4abf8977.png"
      },
      {
        name: "Coastal Navigator",
        category: "Caps",
        price: "165.00",
        material: "Cotton Canvas",
        description: "Modern bucket hat in navy cotton canvas. Combines contemporary style with premium materials.",
        features: ["Heavy-weight canvas", "Contrast stitching", "Reversible design", "Packable"],
        imageUrl: "/attached_assets/generated_images/Navy_bucket_hat_premium_d71be189.png"
      },
      {
        name: "Heritage Driver",
        category: "Caps",
        price: "245.00",
        material: "Leather & Wool",
        description: "Classic flat cap featuring premium leather trim and herringbone wool. A nod to traditional British craftsmanship.",
        features: ["Herringbone wool", "Leather trim", "Satin lining", "Adjustable"],
        imageUrl: "/attached_assets/generated_images/Brown_leather_flat_cap_6814391d.png"
      },
      {
        name: "Garden Party",
        category: "Wide-Brim",
        price: "295.00",
        material: "Fine Felt",
        description: "Burgundy wide-brim sun hat with elegant ribbon detail. Perfect for outdoor sophistication.",
        features: ["Premium felt", "Wide 4-inch brim", "Interior drawstring", "Handcrafted"],
        imageUrl: "/attached_assets/generated_images/Burgundy_wide-brim_sun_hat_6341e69d.png"
      },
      {
        name: "Urban Explorer",
        category: "Caps",
        price: "155.00",
        material: "Brushed Cotton",
        description: "Minimalist baseball cap in olive green. Premium materials meet modern streetwear aesthetic.",
        features: ["Brushed cotton", "Leather strap", "Unstructured crown", "Brass hardware"],
        imageUrl: "/attached_assets/generated_images/Olive_baseball_cap_premium_b4e023cd.png"
      },
      {
        name: "The Aristocrat",
        category: "Fedoras",
        price: "315.00",
        material: "Premium Wool Felt",
        description: "Grey trilby with a refined narrow brim. Sophisticated styling for the modern gentleman.",
        features: ["Narrow brim", "Grosgrain band", "Leather sweatband", "Hand-finished"],
        imageUrl: "/attached_assets/generated_images/Grey_trilby_gentleman_hat_08823e4e.png"
      },
      {
        name: "Venice Summer",
        category: "Seasonal",
        price: "275.00",
        material: "Woven Straw",
        description: "Beige straw boater with classic black ribbon. Vintage elegance for warm weather occasions.",
        features: ["Tightly woven straw", "Flat crown & brim", "Black ribbon band", "Vintage style"],
        imageUrl: "/attached_assets/generated_images/Beige_straw_boater_hat_5cff2980.png"
      }
    ];

    initialProducts.forEach(product => {
      const id = randomUUID();
      this.products.set(id, { ...product, id });
    });
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }

  async getInquiries(): Promise<Inquiry[]> {
    return Array.from(this.inquiries.values());
  }

  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    const id = randomUUID();
    const inquiry: Inquiry = { ...insertInquiry, id };
    this.inquiries.set(id, inquiry);
    return inquiry;
  }
}

export const storage = new MemStorage();
