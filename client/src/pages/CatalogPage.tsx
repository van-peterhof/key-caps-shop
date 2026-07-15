import { useMemo, useState } from 'react';
import type { Product } from '../types/product';
import { SearchBar } from '../components/SearchBar';
import { ProductList } from '../components/ProductList';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';

export function CatalogPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const categories = ['All', 'Full set', 'Alpha kit', 'Accent kit'];
  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = category === 'All' || product.category === category;
        const searchText = `${product.name} ${product.description} ${product.category}`.toLowerCase();
        return matchesCategory && searchText.includes(query.toLowerCase());
      }),
    [category, query],
  );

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
        <div className="hero-feature palette-signal">
          <div className="feature-topline">
            <span>New release / 001</span>
            <span>Signal No. 03</span>
          </div>
          <div className="key-scene key-scene-large" aria-hidden="true">
            <span className="key key-one">ESC</span>
            <span className="key key-two">03</span>
            <span className="key key-three">K</span>
            <span className="key key-four">↵</span>
          </div>
          <button className="feature-button" type="button" onClick={() => setSelectedProduct(products[0])}>
            <span>View release</span>
            <span>€118</span>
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
        <ProductList products={filteredProducts} onProductClick={setSelectedProduct} />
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
