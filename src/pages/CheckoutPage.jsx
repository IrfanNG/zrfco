import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './CheckoutPage.css';

export default function CheckoutPage() {
  const { clearCart } = useCart();
  const navigate = useNavigate();
  const [shippingMethod, setShippingMethod] = useState('standard');

  const demoItems = [
    {
      product: {
        id: '1',
        name: 'ISO-SURGE WHEY ISOLATE',
        category: 'VANILLA ICE CREAM / 2LBS',
        price: 320.00,
        image: 'https://images.unsplash.com/photo-1579722820308-d74e571900a9?q=80&w=1000&auto=format&fit=crop',
      },
      quantity: 2
    },
    {
      product: {
        id: '2',
        name: 'PRE-KINETIC ENERGY',
        category: 'BLUE RASPBERRY / 30 SERVINGS',
        price: 145.00,
        image: 'https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=1000&auto=format&fit=crop',
      },
      quantity: 1
    }
  ];

  const subtotal = 465.00;
  const taxes = 27.90;
  const total = 492.90;

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    navigate('/order-success');
  };

  return (
      <main className="checkout-page">
      <h1 className="checkout-page-title">CHECKOUT</h1>

      <div className="checkout-layout">
        <div className="checkout-left">
          
          <div className="section-header">
            <h2 className="section-title">Contact Information</h2>
            <Link to="/login" className="login-link">Log in</Link>
          </div>
          <input type="email" className="form-input" placeholder="EMAIL ADDRESS" />
          <label className="checkbox-row">
            <input type="checkbox" />
            Email me with news and offers
          </label>

          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Shipping Address</h2>
          <select className="form-input" defaultValue="Malaysia">
            <option value="Malaysia">Malaysia</option>
          </select>
          <div className="form-row">
            <input type="text" className="form-input" placeholder="FIRST NAME" />
            <input type="text" className="form-input" placeholder="LAST NAME" />
          </div>
          <input type="text" className="form-input" placeholder="COMPANY (OPTIONAL)" />
          <input type="text" className="form-input" placeholder="ADDRESS" />
          <input type="text" className="form-input" placeholder="APARTMENT, SUITE, ETC. (OPTIONAL)" />
          <div className="form-row">
            <input type="text" className="form-input" placeholder="POSTAL CODE" />
            <input type="text" className="form-input" placeholder="CITY" />
          </div>
          <select className="form-input" defaultValue="">
            <option value="" disabled>STATE / PROVINCE</option>
            <option value="KL">Kuala Lumpur</option>
            <option value="Selangor">Selangor</option>
          </select>
          <input type="text" className="form-input" placeholder="PHONE" />

          <h2 className="section-title" style={{ marginTop: '3rem', marginBottom: '1.5rem' }}>Shipping Method</h2>
          <div className="radio-group">
            <label className={`radio-option ${shippingMethod === 'standard' ? 'selected' : ''}`}>
              <div className="radio-circle"></div>
              <input 
                type="radio" 
                name="shipping" 
                value="standard" 
                checked={shippingMethod === 'standard'} 
                onChange={() => setShippingMethod('standard')}
                style={{ display: 'none' }}
              />
              <div className="radio-label">
                <div className="radio-title">Standard Shipping</div>
                <div className="radio-desc">3-5 Business Days</div>
              </div>
              <div className="radio-price">RM 10.00</div>
            </label>
            <label className={`radio-option ${shippingMethod === 'express' ? 'selected' : ''}`}>
              <div className="radio-circle"></div>
              <input 
                type="radio" 
                name="shipping" 
                value="express" 
                checked={shippingMethod === 'express'} 
                onChange={() => setShippingMethod('express')}
                style={{ display: 'none' }}
              />
              <div className="radio-label">
                <div className="radio-title">Express Courier</div>
                <div className="radio-desc">1-2 Business Days</div>
              </div>
              <div className="radio-price">RM 25.00</div>
            </label>
          </div>

          <div className="divider"></div>

          <div className="section-header">
            <h2 className="section-title">Payment</h2>
            <span className="demo-tag"><span className="demo-dot"></span> DEMO MODE</span>
          </div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', marginBottom: '1.5rem' }}>
            All transactions are secure and encrypted. This is a demonstration environment.
          </p>
          <div className="payment-box">
            <div className="payment-placeholder">**** **** **** 4242</div>
            <div className="payment-btn-mock">SIMULATED PAYMENT ENTRY</div>
            <div className="payment-placeholder">12/25</div>
            <div className="payment-placeholder">ZRFCO CUSTOMER</div>
          </div>

          <div className="checkout-footer">
            <Link to="/cart" className="return-link">
              <ArrowLeft size={14} strokeWidth={2} /> RETURN TO CART
            </Link>
            <button className="complete-btn" onClick={handleSubmit}>
              COMPLETE DEMO ORDER
            </button>
          </div>

        </div>

        <div className="checkout-right">
          <h3 className="order-summary-title">ORDER SUMMARY</h3>
          
          <div style={{ marginBottom: '2rem', borderBottom: '1px solid #E5E5E5', paddingBottom: '1rem' }}>
            {demoItems.map(item => (
              <div key={item.product.id} className="summary-item">
                <div className="summary-item-img-wrap">
                  <img src={item.product.image} className="summary-item-img" alt={item.product.name} />
                  <span className="summary-item-qty">{item.quantity}</span>
                </div>
                <div className="summary-item-info">
                  <div className="summary-item-name">{item.product.name}</div>
                  <div className="summary-item-desc">{item.product.category}</div>
                </div>
                <div className="summary-item-price">RM {item.product.price.toFixed(2)}</div>
              </div>
            ))}
          </div>

          <div className="discount-row">
            <input type="text" className="discount-input" placeholder="DISCOUNT CODE" />
            <button className="discount-btn">APPLY</button>
          </div>
          <div style={{ borderBottom: '1px solid #E5E5E5', paddingBottom: '1rem', marginBottom: '1rem' }}>
            <div className="totals-row">
              <span>Subtotal</span>
              <span className="totals-val">RM {subtotal.toFixed(2)}</span>
            </div>
            <div className="totals-row">
              <span>Shipping</span>
              <span className="totals-val">Calculated at next step</span>
            </div>
            <div className="totals-row">
              <span>Taxes</span>
              <span className="totals-val">RM {taxes.toFixed(2)}</span>
            </div>
          </div>

          <div className="grand-total-row">
            <span className="grand-total-label">TOTAL</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>MYR</span>
              <span className="grand-total-val">RM {total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
