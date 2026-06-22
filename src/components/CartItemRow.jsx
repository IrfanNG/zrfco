import { Minus, Plus, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './CartItemRow.css';

export default function CartItemRow({ item }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="cart-item-row">

      <button
        className="cart-item-remove"
        onClick={() => removeItem(item.product.id)}
        aria-label={`Remove ${item.product.name}`}
      >
        <X size={20} strokeWidth={1.5} />
      </button>

      <div className="cart-item-image-wrap">
        <img
          src={item.product.image}
          alt={item.product.name}
          className="cart-item-image"
        />
      </div>

      <div className="cart-item-details">
        <div>
          <h4 className="cart-item-name">{item.product.name}</h4>
          <p className="cart-item-category">
            CATEGORY: {item.product.category}
          </p>
        </div>

        <div className="cart-item-controls">
          <div className="qty-selector">
            <button
              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
            >
              <Minus size={14} />
            </button>
            <input
              type="text"
              readOnly
              value={item.quantity}
            />
            <button
              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
            >
              <Plus size={14} />
            </button>
          </div>

          <div className="cart-item-subtotal">
            <span>RM {(item.product.price * item.quantity).toFixed(2)}</span>
          </div>
        </div>
      </div>

    </div>
  );
}
