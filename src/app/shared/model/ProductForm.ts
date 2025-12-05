interface ProductForm {
  name: string;
  description: string;
  size: string;
  gender: string;
  price: number | null;
  stock: number | null;
  discount: number | null;
  discountType: string;
  category: string;
  image: string | null;
  images: string[];
}