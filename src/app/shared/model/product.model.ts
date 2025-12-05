export interface Product {
  id: number;
  imageUrl: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  rating: number;
  reviews: number;
}
