import productJson from './products.json';

export interface ProductField {
  [key: string]: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  image?: string;
  fields: ProductField;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface ProductData {
  categories: Category[];
  products: Product[];
}

export const productData: ProductData = productJson as ProductData;
