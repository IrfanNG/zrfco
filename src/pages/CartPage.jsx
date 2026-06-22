import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';
import CartItemRow from '../components/CartItemRow';
import './CartPage.css';

export default function CartPage() {
  const { items, subtotal, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <main className="cart-page empty-cart-page">
        <div className="container">
          <div className="empty-cart-icon-wrap">
            <div className="empty-cart-ring"></div>
            <div className="empty-cart-ring"></div>
            <div className="empty-cart-ring"></div>
            <div className="empty-cart-ring"></div>
            <div className="empty-cart-icon-inner">
              <ShoppingBag size={80} color="#9A5B2E" strokeWidth={2.5} />
            </div>
          </div>
          <h1 className="empty-cart-title">YOUR CART IS EMPTY</h1>
          <p className="empty-cart-text">
            Looks like you haven't added any performance fuel to your cart yet.<br/>
            Gear up for your next session.
          </p>
          <Link to="/" className="browse-products-btn">
            BROWSE PRODUCTS
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>YOUR CART</h1>
          <span>{items.length} ITEMS</span>
        </div>

        <div className="cart-layout">
          <div className="cart-items-section">
            <div className="cart-items">
              {items.map(item => (
                <CartItemRow key={item.product.id} item={item} />
              ))}
            </div>

            <div className="cart-actions">
              <Link to="/">
                <ArrowLeft size={16} /> CONTINUE SHOPPING
              </Link>
              <button onClick={clearCart}>
                CLEAR CART
              </button>
            </div>
          </div>

          <aside className="cart-summary">
            <h3>Order Summary</h3>
            <div className="cart-summary-divider"></div>

            <div className="cart-summary-rows">
              <div className="cart-summary-row">
                <span>SUBTOTAL</span>
                <span>RM {subtotal.toFixed(2)}</span>
              </div>
              <div className="cart-summary-row">
                <span>ESTIMATED SHIPPING</span>
                <span>CALCULATED AT CHECKOUT</span>
              </div>
              <div className="cart-summary-row">
                <span>TAXES</span>
                <span>RM 0.00</span>
              </div>
            </div>

            <div className="cart-summary-divider" style={{ margin: '1.5rem 0' }}></div>

            <div className="cart-summary-total">
              <span>TOTAL</span>
              <span>RM {subtotal.toFixed(2)}</span>
            </div>

            <Link to="/checkout" className="cart-checkout-btn">
              PROCEED TO CHECKOUT <ArrowRight size={16} />
            </Link>

            <p className="cart-summary-note">
              Secure checkout powered by Stripe. All major credit cards accepted.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
