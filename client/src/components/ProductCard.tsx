import { useEffect, useState } from 'react';
import { fetchProductById } from '../api/products';
import type { ProductDetail, ProductSummary } from '../types/product';

interface ProductCardProps {
  product: ProductSummary;
  onClose: () => void;
}

function formatRating(rating: number): string {
  return rating > 0 ? `${rating.toFixed(1)} / 5` : 'No ratings';
}

export function ProductCard({ product, onClose }: ProductCardProps) {
  const [detail, setDetail] = useState<ProductDetail | null>(null);
  const [error, setError] = useState<string | null>(null);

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

  useEffect(() => {
    let active = true;

    setDetail(null);
    setError(null);
    fetchProductById(product.id)
      .then((result) => {
        if (active) setDetail(result);
      })
      .catch(() => {
        if (active) setError('Failed to load reviews');
      });

    return () => {
      active = false;
    };
  }, [product.id]);

  const displayedProduct = detail ?? product;

  return (
    <div className="product-overlay" role="dialog" aria-modal="true" aria-labelledby="product-title">
      <button className="overlay-dismiss" type="button" onClick={onClose} aria-label="Close product details" />
      <div className="product-drawer">
        <div className={`drawer-art palette-${displayedProduct.palette}`}>
          <div className="feature-topline">
            <span>{displayedProduct.category}</span>
            <button className="close-button" type="button" onClick={onClose}>
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="key-scene key-scene-large" aria-hidden="true">
            {displayedProduct.keys.map((key, index) => (
              <span className={`key key-${index + 1}`} key={`${key}-${index}`}>
                {key}
              </span>
            ))}
          </div>
        </div>
        <div className="drawer-content">
          <p className="section-index">Object {String(displayedProduct.id).padStart(2, '0')}</p>
          <h2 id="product-title">{displayedProduct.name}</h2>
          <p className="drawer-description">{displayedProduct.description}</p>
          <dl className="product-specs">
            <div><dt>Profile</dt><dd>{displayedProduct.profile}</dd></div>
            <div><dt>Material</dt><dd>{displayedProduct.material}</dd></div>
            <div><dt>Rating</dt><dd>{formatRating(displayedProduct.rating)} ({displayedProduct.reviewCount})</dd></div>
            <div><dt>Availability</dt><dd>{displayedProduct.badge ?? 'In stock'}</dd></div>
          </dl>
          <section className="product-reviews">
            <h3>Reviews</h3>
            {error && <p>{error}</p>}
            {!detail && !error && <p>Loading reviews...</p>}
            {detail && detail.reviews.length === 0 && <p>No reviews yet.</p>}
            {detail?.reviews.map((review) => (
              <article key={review.id}>
                <p><strong>{review.authorName}</strong> — {review.rating}/5</p>
                <p>{review.comment}</p>
              </article>
            ))}
          </section>
          <button className="add-button" type="button">
            <span>Add to bag</span>
            <span>€{displayedProduct.price}</span>
          </button>
          <p className="shipping-copy">Ships in 2–4 business days. Taxes calculated at checkout.</p>
        </div>
      </div>
    </div>
  );
}
