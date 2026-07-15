import type { Product } from '../types/product';

interface ProductListProps {
  onProductClick: (product: Product) => void;
}

export function ProductList({ onProductClick: _onProductClick }: ProductListProps) {
  return (
    <ul>
      {/* TODO: render products */}
    </ul>
  );
}
