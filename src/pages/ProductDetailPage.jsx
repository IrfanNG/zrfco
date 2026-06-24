import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Minus, Plus, ArrowRight, Package, CheckCircle } from 'lucide-react';
import products from '../data/products';
import { useCart } from '../context/CartContext';
import './ProductDetailPage.css';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [showToast, setShowToast] = useState(false);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      addItem(product);
    }
    setShowToast(true);
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  if (!product) {
    return (
      <main className="product-detail-page">
        <div className="container" style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 2rem' }}>
          <nav className="breadcrumb">
            <Link to="/">HOME</Link>
            <span>&gt;</span>
            <span className="breadcrumb-active">PRODUCT NOT FOUND</span>
          </nav>
          <div style={{ textAlign: 'center', padding: '6rem 0' }}>
            <h1 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '1rem' }}>Product Not Found</h1>
            <p style={{ color: '#4A4A4A', marginBottom: '2rem' }}>The product you are looking for does not exist.</p>
            <Link to="/" className="hero-btn" style={{ display: 'inline-block' }}>BACK TO SHOP</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="product-detail-page">
      {showToast && (
        <div className="toast-success">
          <CheckCircle size={18} />
          <span>{product.name} added to cart</span>
        </div>
      )}
      <div className="container" style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 2rem' }}>
        <nav className="breadcrumb">
          <Link to="/">HOME</Link>
          <span>&gt;</span>
          <Link to="/">{product.category.toUpperCase()}</Link>
          <span>&gt;</span>
          <span className="breadcrumb-active">{product.name.toUpperCase()}</span>
        </nav>

        <div className="product-detail-layout">
          <div className="product-gallery">
            <div className="main-image-wrap">
              {product.bestSeller && <div className="new-formula-badge">BESTSELLER</div>}
              <img src={product.image} alt={product.name} />
            </div>
          </div>

          <div className="product-info-col">
            <div className="stock-indicator" style={{ color: product.inStock ? '#000' : '#FF4D4D' }}>
              <div className="stock-dot" style={{ background: product.inStock ? 'var(--success-green)' : 'var(--danger-red)' }}></div>
              {product.inStock ? 'IN STOCK' : 'OUT OF STOCK'}
            </div>
            
            <h1 className="product-detail-title">{product.name}</h1>
            <p className="product-price">RM {product.price.toFixed(2)}</p>
            
            <div className="accordion-divider" style={{ margin: '1rem 0 2rem' }}></div>
            
            <p className="product-desc">
              {product.description}
            </p>

            {product.type === 'bundle' && product.bundleItems.length > 0 && (
              <div className="options-section">
                <div className="options-header">
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Package size={16} />
                    BUNDLE INCLUDES
                  </span>
                </div>
                <ul style={{ paddingLeft: '1.25rem', marginTop: '0.5rem', fontSize: '0.9rem', color: '#4A4A4A', lineHeight: 1.8 }}>
                  {product.bundleItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="accordion-divider"></div>

            <div className="qty-add-row">
              <div>
                <div className="options-header">
                  <span>QTY</span>
                </div>
                <div className="qty-selector">
                  <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={14} /></button>
                  <input type="text" className="qty-input" value={qty} readOnly />
                  <button className="qty-btn" onClick={() => setQty(qty + 1)}><Plus size={14} /></button>
                </div>
              </div>
              <button className="add-to-cart-btn" onClick={handleAdd} disabled={!product.inStock}>
                {product.inStock ? <>ADD TO CART <ArrowRight size={16} /></> : 'UNAVAILABLE'}
              </button>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
