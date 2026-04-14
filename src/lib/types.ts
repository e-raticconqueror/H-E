export type CategorySlug =
  | "hidratacion"
  | "carbohidratos"
  | "superfoods"
  | "suplementos";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  imageUrl: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategorySlug;
  description: string;
  longDescription: string;
  benefits: string[];
  ingredients: string[];
  price: number;
  images: string[];
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface KitProductItem {
  productId: Product["id"];
  quantityLabel: string;
  quantityForTotal: number;
}

export interface PerformanceKit {
  id: string;
  name: string;
  objective: string;
  imageUrl: string;
  includes: KitProductItem[];
  usage: string[];
  insight: string;
}
