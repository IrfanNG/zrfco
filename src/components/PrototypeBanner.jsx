import { Clock, X } from 'lucide-react';
import './PrototypeBanner.css';

export default function PrototypeBanner() {
  return (
    <div className="proto-banner" role="status" aria-label="This is a prototype store" style={{ background: '#F5EFE8', color: '#B87A4A', display: 'flex', justifyContent: 'center', padding: '8px 0', fontSize: '12px', fontWeight: '500' }}>
      <div className="container proto-banner-inner" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
        <Clock size={14} className="proto-banner-icon" aria-hidden="true" style={{ color: '#B87A4A' }} />
        <span className="proto-banner-label" style={{ fontWeight: '700', letterSpacing: '0.5px' }}>PROTOTYPE STORE</span>
        <X size={14} style={{ opacity: 0.5, margin: '0 4px' }} />
        <span className="proto-banner-text" style={{ color: '#7A6B5D' }}>This is a demo store. No real payments will be processed.</span>
      </div>
    </div>
  );
}
