import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <article className="product-card" style={{ position: 'relative', border: '1px solid #E8DFD6', borderRadius: '12px', padding: '16px', background: '#FFFFFF' }}>
      <Link to={`/product/${product.id}`} className="product-card-img-link" aria-label={`View ${product.name}`}>
        <div className="product-card-img-wrap" style={{ position: 'relative', background: '#F8F6F2', borderRadius: '8px', padding: '24px', marginBottom: '16px' }}>
          <button style={{ position: 'absolute', top: '12px', right: '12px', color: '#A89888' }} aria-label="Add to wishlist">
            <Heart size={20} strokeWidth={1.5} />
          </button>
          <img
            src={product.image}
            alt={product.name}
            className="product-card-img"
            loading="lazy"
            style={{ width: '100%', height: 'auto', objectFit: 'contain', aspectRatio: '1/1' }}
          />
          {product.bestSeller && (
            <span style={{ position: 'absolute', bottom: '-10px', left: '16px', background: '#9A5B2E', color: 'white', padding: '4px 8px', fontSize: '10px', fontWeight: 'bold', borderRadius: '4px', letterSpacing: '0.5px' }}>
              BEST SELLER
            </span>
          )}
        </div>
      </Link>
      <div className="product-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <Link to={`/product/${product.id}`} className="product-card-name-link" style={{ textDecoration: 'none' }}>
          <h3 className="product-card-name" style={{ fontSize: '14px', fontWeight: '700', color: '#1C120D', margin: 0 }}>{product.name}</h3>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', marginBottom: '8px' }}>
          <span style={{ color: '#B87A4A', fontWeight: '600' }}>No</span>
          <span style={{ color: '#A89888' }}>reviews yet</span>
        </div>
        <p className="product-card-price" style={{ fontSize: '14px', fontWeight: '700', margin: 0, color: '#1C120D' }}>RM{product.price.toFixed(2)}</p>
        <span style={{ fontSize: '12px', color: '#315B24', fontWeight: '600', marginTop: '4px', marginBottom: '12px' }}>
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </span>
        <button
          className="btn btn-primary btn-sm product-card-add"
          onClick={() => addItem(product)}
          disabled={!product.inStock}
          aria-label={product.inStock ? `Add ${product.name} to cart` : `${product.name} is unavailable`}
          style={{ width: '100%', background: '#1C120D', color: 'white', border: 'none', borderRadius: '6px', padding: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: '600' }}
        >
          <ShoppingCart size={16} />
          {product.inStock ? 'ADD TO CART' : 'UNAVAILABLE'}
        </button>
      </div>
    </article>
  );
}
