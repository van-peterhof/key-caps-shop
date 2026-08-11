import type { ProductSummary } from '../types/product';

interface ProductListProps {
  products: ProductSummary[];
  onProductClick: (product: ProductSummary) => void;
}

export function ProductList({ products, onProductClick }: ProductListProps) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p>No keys found.</p>
        <span>Try another search or collection.</span>
      </div>
    );
  }

  return (
    <ul className="product-grid">
      {products.map((product, index) => (
        <li className="product-item" key={product.id}>
          <button className="product-tile" type="button" onClick={() => onProductClick(product)}>
            <div className={`product-art palette-${product.palette}`}>
              <div className="product-corner">
                <span>{String(index + 1).padStart(2, '0')}</span>
                {product.badge && <span className="product-badge">{product.badge}</span>}
              </div>
              <div className="key-scene" aria-hidden="true">
                {product.keys.map((key, keyIndex) => (
                  <span className={`key key-${keyIndex + 1}`} key={`${key}-${keyIndex}`}>
                    {key}
                  </span>
                ))}
              </div>
            </div>
            <div className="product-info">
              <div>
                <h3>{product.name}</h3>
                <p>{product.category} / {product.profile}</p>
              </div>
              <p>€{product.price}</p>
            </div>
          </button>
        </li>
      ))}
    </ul>
  );
}
