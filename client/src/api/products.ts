import type { ProductDetail, ProductSummary } from '../types/product';

export async function fetchProducts(): Promise<ProductSummary[]> {
  const response = await fetch('/api/products');
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  return response.json() as Promise<ProductSummary[]>;
}

export async function fetchProductById(id: number): Promise<ProductDetail> {
  const response = await fetch(`/api/products/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch product');
  }
  return response.json() as Promise<ProductDetail>;
}
