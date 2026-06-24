import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, CheckCircle } from 'lucide-react';
import products from '../data/products';
import { useCart } from '../context/CartContext';
import Carousel from '../components/Carousel';
import logoSrc from '../assets/zrfco-logo.jpg';
import heroImage from '../assets/hero-image.png';
import './HomePage.css';

export default function HomePage({ searchQuery, onSearchChange }) {
  const { addItem } = useCart();
  const [activeCat, setActiveCat] = useState('ALL PRODUCTS');
  const [showAll, setShowAll] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastProduct, setToastProduct] = useState('');
  const { hash } = useLocation();

  const handleAdd = (product) => {
    addItem(product);
    setToastProduct(product.name);
    setShowToast(true);
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [showToast]);
  const categories = ['ALL PRODUCTS', 'GROWTH & PERFORMANCE', 'RECOVERY & REPAIR', 'COGNITIVE RESEARCH', 'WELLNESS RESEARCH', 'BUNDLES'];

  const previousSearchRef = useRef('');

  useEffect(() => {
    if (hash === '#products') {
      document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hash]);

  useEffect(() => {
    const previousQuery = previousSearchRef.current.trim();
    const currentQuery = searchQuery.trim();

    if (!previousQuery && currentQuery) {
      requestAnimationFrame(() => {
        document.getElementById('products')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    }

    previousSearchRef.current = searchQuery;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShowAll(false);
  }, [searchQuery]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = products.filter(product => {
    const categoryMatches = activeCat === 'ALL PRODUCTS' || product.category.toUpperCase() === activeCat;
    const searchMatches = !normalizedQuery ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery) ||
      product.bundleItems.some(item => item.toLowerCase().includes(normalizedQuery));
    return categoryMatches && searchMatches;
  });

  const displayedProducts = showAll ? filteredProducts : filteredProducts.slice(0, 8);

  return (
    <main>
      {showToast && (
        <div className="toast-success">
          <CheckCircle size={18} />
          <span>{toastProduct} added to cart</span>
        </div>
      )}
      <section className="hero" style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 100%), url(${heroImage})` }}>
        <h1 className="hero-title">
          PRECISION<br />
          WITHOUT COMPROMISE
        </h1>
        <p className="hero-subtitle">
          Premium research peptides, presented with consistency, clarity, and uncompromising standards.
        </p>
        <button
          type="button"
          className="hero-btn"
          onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
        >
          EXPLORE PEPTIDES
        </button>
      </section>

      <Carousel />

      <nav className="categories-bar" aria-label="Product categories">
        {categories.map(cat => (
          <button
            key={cat}
            className={`cat-link ${activeCat === cat ? 'active' : ''}`}
            onClick={() => { setActiveCat(cat); setShowAll(false); }}
          >
            {cat}
          </button>
        ))}
      </nav>

      <section className="products-section" id="products">
        {filteredProducts.length === 0 ? (
          <div className="empty-state">
            <p>No products found for &ldquo;{searchQuery}&rdquo;.</p>
            <button type="button" className="empty-state-clear" onClick={() => onSearchChange('')}>
              Clear search
            </button>
          </div>
        ) : (
          <>
            <div className="products-grid">
              {displayedProducts.map(product => (
                <article key={product.id} className={`product-card ${!product.inStock ? 'out-of-stock' : ''}`}>
                  <Link to={`/product/${product.id}`} className="product-card-link" aria-label={`View details for ${product.name}`}>
                    <div className="product-img-wrap">
                      {product.bestSeller && <div className="bestseller-badge">BESTSELLER</div>}
                      <img src={product.image} alt={product.name} className="product-img" />
                    </div>
                    <div className="product-info">
                      <div className="product-header">
                        <h3 className="product-title">{product.name}</h3>
                        <div className="product-price-stack">
                          <span className="price-currency">RM</span>
                          <span className="price-amount">{product.price}</span>
                        </div>
                      </div>
                      <p className="product-desc">{product.description}</p>
                      <div className="stock-status" style={{ color: product.inStock ? '#000' : '#FF4D4D' }}>
                        <div className={`status-dot ${product.inStock ? 'in' : 'out'}`}></div>
                        {product.inStock ? 'IN STOCK' : 'OUT OF STOCK'}
                      </div>
                    </div>
                  </Link>
                  <div className="product-card-actions">
                    <button
                      className="product-card-add-btn"
                      onClick={() => handleAdd(product)}
                      disabled={!product.inStock}
                      aria-label={product.inStock ? `Add ${product.name} to cart` : `${product.name} is unavailable`}
                    >
                      <ShoppingCart size={16} />
                      {product.inStock ? 'ADD TO CART' : 'UNAVAILABLE'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
            {filteredProducts.length > 8 && (
              <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                <button
                  type="button"
                  className="hero-btn"
                  onClick={() => setShowAll(prev => !prev)}
                >
                  {showAll ? 'SHOW LESS' : 'SEE MORE PRODUCTS'}
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <footer className="footer">
        <div className="footer-logo">
          <img src={logoSrc} alt="ZRFCO" className="footer-logo-img" />
        </div>
        <div className="footer-links">
          <Link to="/">SHOP ALL</Link>
          <Link to="/">ABOUT US</Link>
          <Link to="/">SHIPPING POLICY</Link>
          <Link to="/">CONTACT</Link>
        </div>
        <div className="footer-copy">
          © 2024 ZRFCO MALAYSIA. FOR DEMONSTRATION PURPOSES ONLY.
        </div>
      </footer>
    </main>
  );
}
