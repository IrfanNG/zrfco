import { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Search, User, ShoppingCart, X } from 'lucide-react';
import logoSrc from '../assets/zrfco-logo.jpg';

export default function Header({ searchQuery, onSearchChange }) {
  const { itemCount } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const isCart = location.pathname === '/cart';
  const [searchOpen, setSearchOpen] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (searchOpen && inputRef.current) inputRef.current.focus();
  }, [searchOpen]);

  const handleSearchToggle = useCallback(() => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => setSearchOpen(true), 100);
    } else {
      setSearchOpen(prev => !prev);
    }
  }, [location.pathname, navigate]);

  const handleClose = useCallback(() => {
    onSearchChange('');
    setSearchOpen(false);
  }, [onSearchChange]);

  useEffect(() => {
    const handler = e => { if (e.key === 'Escape' && searchOpen) handleClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [searchOpen, handleClose]);

  const searchInput = (
    <div className="header-search-input">
      <Search size={16} style={{ color: 'var(--gray-text)', flexShrink: 0 }} />
      <input
        ref={inputRef}
        type="text"
        value={searchQuery}
        onChange={e => onSearchChange(e.target.value)}
        placeholder="Search peptides or bundles"
        aria-label="Search products"
      />
      <button type="button" className="header-clear-btn" onClick={handleClose} aria-label="Close search">
        <X size={20} />
      </button>
    </div>
  );

  return (
    <header className="header">
      <div className="header-left">
        <Link to="/" className="header-logo" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src={logoSrc} alt="" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
          ZRFCO
        </Link>
      </div>

      {!isCart && (
        <div className={`header-center-desktop${searchOpen ? ' search-active' : ''}`}>
          {!searchOpen ? (
            <>
              <Link to="/#products" className="header-link"><ShoppingBag size={14} /> Shop</Link>
              <button type="button" onClick={handleSearchToggle} className="header-link" style={{ cursor: 'pointer', border: 'none', background: 'none', font: 'inherit', color: 'inherit', letterSpacing: '1px' }}><Search size={14} /> Search</button>
              <Link to="/" className="header-link"><User size={14} /> Profile</Link>
            </>
          ) : (
            <div className="header-search-wrap">{searchInput}</div>
          )}
        </div>
      )}

      <div className="header-right">
        {!searchOpen && !isCart && (
          <button type="button" className="header-mobile-search-btn" onClick={handleSearchToggle} aria-label="Search products">
            <Search size={20} />
          </button>
        )}
        <Link to="/cart" className="header-link" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#000', fontWeight: 'bold' }}>
          CART ({itemCount >= 0 ? itemCount : 0}) {!isCart && <ShoppingCart size={18} />}
        </Link>
      </div>

      {searchOpen && (
        <div className="header-search-mobile">{searchInput}</div>
      )}
    </header>
  );
}
