import type { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  onClose: () => void;
}

export function ProductCard({ product, onClose }: ProductCardProps) {
  return (
    <div>
      <button onClick={onClose}>Close</button>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>{product.price}</p>
      <img src={product.imageUrl} alt={product.name} />
    </div>
  );
}
