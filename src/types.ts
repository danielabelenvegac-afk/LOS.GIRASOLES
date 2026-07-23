export type ClothingCondition = 'Nuevo' | 'Seminuevo' | 'Usado';
export type ClothingQuality = 'Normal' | 'Triple A' | 'Premium';

export type ClothingCategory = 
  | 'Damas' 
  | 'Caballeros' 
  | 'Niños' 
  | 'Casual' 
  | 'Formal' 
  | 'Deportivo' 
  | 'Chaquetas' 
  | 'Jeans' 
  | 'Vestidos';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // In USD ($1.50 - $20.00)
  originalPrice?: number;
  condition: ClothingCondition;
  quality: ClothingQuality;
  category: ClothingCategory[];
  size: string[];
  brand: string;
  image: string;
  isNewArrival?: boolean;
  featured?: boolean;
  inStock: boolean;
  color: string;
  material: string;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
