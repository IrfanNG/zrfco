import { ShieldCheck, Truck, Lock, MapPin } from 'lucide-react';
import './TrustStrip.css';

const TRUST_ITEMS = [
  { icon: ShieldCheck, label: 'RESEARCH BACKED', text: 'Premium Formulas' },
  { icon: Truck, label: 'FAST DELIVERY', text: 'Across Malaysia' },
  { icon: Lock, label: 'SECURE CHECKOUT', text: '100% Demo' },
  { icon: MapPin, label: 'CUSTOMER SUPPORT', text: "We're here to help" },
];

export default function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Trust indicators">
      <div className="container trust-strip-inner">
        {TRUST_ITEMS.map((item, i) => (
          <div key={i} className="trust-item">
            <item.icon size={28} strokeWidth={1.2} className="trust-icon" aria-hidden="true" />
            <div className="trust-text">
              <span className="trust-label">{item.label}</span>
              <span className="trust-desc">{item.text}</span>
            </div>
            {i < TRUST_ITEMS.length - 1 && <div className="trust-divider" aria-hidden="true" />}
          </div>
        ))}
      </div>
    </section>
  );
}
