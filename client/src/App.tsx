import { CatalogPage } from './pages/CatalogPage';
import './styles.css';

export function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#" aria-label="Keyform home">
          <span className="brand-mark">K</span>
          <span>KEY/FORM</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#catalog">Shop</a>
          <a href="#catalog">Collections</a>
          <a href="#studio">Studio</a>
        </nav>
        <div className="header-actions">
          <span className="shipping-note">Worldwide shipping</span>
          <button className="bag-button" type="button" aria-label="Shopping bag, 0 items">
            Bag <span>00</span>
          </button>
        </div>
      </header>
      <main className="site-main">
        <CatalogPage />
      </main>
      <footer className="site-footer" id="studio">
        <div>
          <span className="brand footer-brand">
            <span className="brand-mark">K</span>
            <span>KEY/FORM</span>
          </span>
          <p>Objects for the keys you touch every day.</p>
        </div>
        <div className="footer-links">
          <a href="mailto:studio@keyform.example">Email</a>
          <a href="#catalog">Instagram</a>
          <a href="#catalog">Shipping</a>
        </div>
        <p className="footer-meta">Tallinn, EE<br />© 2026</p>
      </footer>
    </div>
  );
}
