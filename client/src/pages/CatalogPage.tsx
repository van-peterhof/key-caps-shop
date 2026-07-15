import { useState } from 'react';
import type { Product } from '../types/product';
import { SearchBar } from '../components/SearchBar';
import { ProductList } from '../components/ProductList';
import { ProductCard } from '../components/ProductCard';

export function CatalogPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div>
      <SearchBar />
      <ProductList onProductClick={setSelectedProduct} />
      {selectedProduct && (
        <ProductCard
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
