import { FaCheckCircle, FaShoppingCart, FaTimes } from './Icons';

export default function Toast({ toast, onClose, onOpenCart }) {
  if (!toast) return null;

  return (
    <div className="toast-notification-banner">
      <div className="toast-icon">
        <FaCheckCircle size={20} className="text-yellow" />
      </div>
      <div className="toast-content">
        <span className="toast-title">Added to Order</span>
        <span className="toast-message">{toast.message}</span>
      </div>
      <div className="toast-actions">
        <button className="toast-view-btn" onClick={onOpenCart}>
          <FaShoppingCart size={14} />
          <span>View Cart</span>
        </button>
        <button className="toast-close-btn" onClick={onClose} aria-label="Close notification">
          <FaTimes size={16} />
        </button>
      </div>
    </div>
  );
}
