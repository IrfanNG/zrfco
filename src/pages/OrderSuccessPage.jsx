import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import './OrderSuccessPage.css';

export default function OrderSuccessPage() {
  return (
    <main className="order-success-page">
      <div className="order-success-card">
        
        <div className="order-success-icon-container" aria-hidden="true">
          <Check size={42} strokeWidth={2.5} />
        </div>

        <h1 className="order-success-title">ORDER CONFIRMED</h1>
        <p className="order-success-subtitle">
          Your order has been placed successfully. We'll send you an email<br/>
          with the tracking details soon.
        </p>

        <div className="order-success-details-box">
          <div className="details-top-row">
            <div>
              <div className="detail-label">ORDER NUMBER</div>
              <div className="detail-value">#ZRF-9876543</div>
            </div>
            <div>
              <div className="detail-label">DATE</div>
              <div className="detail-value">October 24, 2024</div>
            </div>
          </div>
          
          <div className="details-divider"></div>
          
          <div>
            <div className="detail-label">SHIPPING ADDRESS</div>
            <div className="detail-value" style={{ lineHeight: '1.6' }}>
              123 Horizon Ridge, Suite 400<br/>
              Kuala Lumpur, 50450<br/>
              Malaysia
            </div>
          </div>
        </div>

        <div className="order-success-actions">
          <Link to="/" className="action-btn btn-primary">
            CONTINUE SHOPPING
          </Link>
          <button className="action-btn btn-secondary">
            VIEW RECEIPT
          </button>
        </div>

      </div>
    </main>
  );
}
