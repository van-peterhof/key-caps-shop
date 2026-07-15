import { useEffect } from 'react';
import type { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  onClose: () => void;
}

export function ProductCard({ product, onClose }: ProductCardProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.classList.add('modal-open');
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div className="product-overlay" role="dialog" aria-modal="true" aria-labelledby="product-title">
      <button className="overlay-dismiss" type="button" onClick={onClose} aria-label="Close product details" />
      <div className="product-drawer">
        <div className={`drawer-art palette-${product.palette}`}>
          <div className="feature-topline">
            <span>{product.category}</span>
            <button className="close-button" type="button" onClick={onClose}>
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="key-scene key-scene-large" aria-hidden="true">
            {product.keys.map((key, index) => (
              <span className={`key key-${index + 1}`} key={`${key}-${index}`}>
                {key}
              </span>
            ))}
          </div>
        </div>
        <div className="drawer-content">
          <p className="section-index">Object {String(product.id).padStart(2, '0')}</p>
          <h2 id="product-title">{product.name}</h2>
          <p className="drawer-description">{product.description}</p>
          <dl className="product-specs">
            <div><dt>Profile</dt><dd>{product.profile}</dd></div>
            <div><dt>Material</dt><dd>{product.material}</dd></div>
            <div><dt>Availability</dt><dd>{product.badge ?? 'In stock'}</dd></div>
          </dl>
          <button className="add-button" type="button">
            <span>Add to bag</span>
            <span>€{product.price}</span>
          </button>
          <p className="shipping-copy">Ships in 2–4 business days. Taxes calculated at checkout.</p>
        </div>
      </div>
    </div>
  );
}
