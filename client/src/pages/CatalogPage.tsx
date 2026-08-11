import { useEffect, useMemo, useState } from 'react';
import { fetchProducts } from '../api/products';
import type { ProductSummary } from '../types/product';
import { SearchBar } from '../components/SearchBar';
import { ProductList } from '../components/ProductList';
import { ProductCard } from '../components/ProductCard';

export function CatalogPage() {
  const [products, setProducts] = useState<ProductSummary[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<ProductSummary | null>(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const categories = ['All', 'Full set', 'Alpha kit', 'Accent kit'];

  useEffect(() => {
    let active = true;

    fetchProducts()
      .then((result) => {
        if (active) setProducts(result);
      })
      .catch(() => {
        if (active) setError('Failed to load products');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = category === 'All' || product.category === category;
        const searchText = `${product.name} ${product.description} ${product.category}`.toLowerCase();
        return matchesCategory && searchText.includes(query.toLowerCase());
      }),
    [category, products, query],
  );
  const featuredProduct = products[0];

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span>Independent keycap studio</span>
            <span>Tallinn — Est. 2024</span>
          </div>
          <h1>
            Small objects.
            <br />
            <span>Big character.</span>
          </h1>
          <div className="hero-footer">
            <p>
              Limited-run keycaps built around color, touch,
              <br className="desktop-break" /> and a very good reason to keep typing.
            </p>
            <a className="text-link" href="#catalog">
              Explore the edit <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className={`hero-feature palette-${featuredProduct?.palette ?? 'signal'}`}>
          <div className="feature-topline">
            <span>New release / 001</span>
            <span>{featuredProduct?.name ?? 'Loading...'}</span>
          </div>
          <div className="key-scene key-scene-large" aria-hidden="true">
            {(featuredProduct?.keys ?? ['ESC', '03', 'K', '↵']).map((key, index) => (
              <span className={`key key-${index + 1}`} key={`${key}-${index}`}>
                {key}
              </span>
            ))}
          </div>
          <button
            className="feature-button"
            type="button"
            onClick={() => setSelectedProduct(featuredProduct)}
            disabled={!featuredProduct}
          >
            <span>View release</span>
            <span>{featuredProduct ? `€${featuredProduct.price}` : '—'}</span>
          </button>
        </div>
      </section>

      <section className="manifesto">
        <p className="section-index">01 / Approach</p>
        <p className="manifesto-copy">
          We make <em>useful little sculptures</em> for mechanical keyboards.
          Thoughtful profiles, durable materials, and color that earns its place.
        </p>
        <div className="manifesto-notes">
          <span>Designed in Estonia</span>
          <span>Made in small batches</span>
          <span>Built to be used</span>
        </div>
      </section>

      <section className="catalog" id="catalog">
        <div className="catalog-heading">
          <div>
            <p className="section-index">02 / Current edit</p>
            <h2>Keys worth keeping.</h2>
          </div>
          <p>{String(filteredProducts.length).padStart(2, '0')} objects</p>
        </div>
        <div className="catalog-tools">
          <div className="filter-group" aria-label="Filter products">
            {categories.map((item) => (
              <button
                className={category === item ? 'filter-button active' : 'filter-button'}
                type="button"
                onClick={() => setCategory(item)}
                key={item}
              >
                {item}
              </button>
            ))}
          </div>
          <SearchBar value={query} onChange={setQuery} />
        </div>
        {loading ? (
          <div className="empty-state"><p>Loading products...</p></div>
        ) : error ? (
          <div className="empty-state"><p>{error}</p></div>
        ) : (
          <ProductList products={filteredProducts} onProductClick={setSelectedProduct} />
        )}
      </section>

      {selectedProduct && (
        <ProductCard
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
}
