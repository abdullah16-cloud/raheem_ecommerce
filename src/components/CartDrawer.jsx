import { useState } from 'react';
import { RESTAURANT_INFO } from '../config/restaurantInfo';
import { FaShoppingCart, FaTimes, FaPlus, FaMinus, FaTrash, FaWhatsapp, FaTruck, FaBurger, FaCheckCircle } from './Icons';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) {
  const [orderType, setOrderType] = useState('delivery'); // 'delivery' or 'takeaway'
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [validationError, setValidationError] = useState('');

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const isFreeDelivery = subtotal >= RESTAURANT_INFO.freeDeliveryThreshold;
  const deliveryFee = orderType === 'delivery' ? (isFreeDelivery ? 0 : RESTAURANT_INFO.deliveryFee) : 0;
  const total = subtotal + deliveryFee;

  // WhatsApp Message Generator
  const handleWhatsAppCheckout = () => {
    if (cartItems.length === 0) {
      setValidationError('Your cart is empty. Add items from the menu first!');
      return;
    }

    if (!customerName.trim()) {
      setValidationError('Please enter your name for the order.');
      return;
    }

    if (!customerPhone.trim()) {
      setValidationError('Please enter your phone number.');
      return;
    }

    if (orderType === 'delivery' && !deliveryAddress.trim()) {
      setValidationError('Please provide your complete delivery address.');
      return;
    }

    setValidationError('');

    // Build the formatted order text
    let message = `🍔 *NEW ORDER - ${RESTAURANT_INFO.name.toUpperCase()}*\n`;
    message += `------------------------------------\n`;
    message += `👤 *Customer:* ${customerName.trim()}\n`;
    message += `📞 *Phone:* ${customerPhone.trim()}\n`;
    message += `🛵 *Order Type:* ${orderType === 'delivery' ? 'Home Delivery' : 'Self Pickup / Takeaway'}\n`;
    if (orderType === 'delivery') {
      message += `📍 *Delivery Address:* ${deliveryAddress.trim()}\n`;
    }
    message += `------------------------------------\n`;
    message += `📋 *ORDER ITEMS:*\n`;

    cartItems.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;
      message += `${index + 1}. *${item.name}* x ${item.quantity}\n`;
      message += `   (Rs. ${item.price} each = Rs. ${itemTotal.toLocaleString()})\n`;
    });

    message += `------------------------------------\n`;
    message += `💵 *Subtotal:* Rs. ${subtotal.toLocaleString()}\n`;
    if (orderType === 'delivery') {
      message += `🛵 *Delivery Fee:* ${deliveryFee === 0 ? 'FREE' : `Rs. ${deliveryFee}`}\n`;
    }
    message += `💰 *TOTAL AMOUNT:* *Rs. ${total.toLocaleString()} PKR*\n`;
    message += `------------------------------------\n`;

    if (orderNotes.trim()) {
      message += `📝 *Special Instructions:* ${orderNotes.trim()}\n`;
      message += `------------------------------------\n`;
    }

    message += `_Sent via Raheem Burger Website Demo_`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  if (!isOpen) return null;

  return (
    <div className="cart-backdrop" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Drawer Header */}
        <div className="cart-header">
          <div className="cart-title-wrapper">
            <div className="cart-header-icon">
              <FaShoppingCart size={20} />
            </div>
            <div>
              <h2 className="cart-title">Your Order Cart</h2>
              <span className="cart-items-count">
                {cartItems.reduce((acc, i) => acc + i.quantity, 0)} items selected
              </span>
            </div>
          </div>
          <button className="cart-close-btn" onClick={onClose} aria-label="Close cart">
            <FaTimes size={20} />
          </button>
        </div>

        {/* Free Delivery Progress Bar */}
        <div className="free-delivery-tracker">
          {isFreeDelivery ? (
            <div className="tracker-unlocked">
              <FaCheckCircle size={16} className="text-yellow" />
              <span>Congratulations! You qualify for <strong>FREE Delivery</strong>!</span>
            </div>
          ) : (
            <div>
              <div className="tracker-text">
                Add <strong>Rs. {(RESTAURANT_INFO.freeDeliveryThreshold - subtotal).toLocaleString()}</strong> more for <strong>FREE Delivery</strong>!
              </div>
              <div className="tracker-bar">
                <div
                  className="tracker-progress"
                  style={{ width: `${Math.min(100, (subtotal / RESTAURANT_INFO.freeDeliveryThreshold) * 100)}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {/* Cart Items List */}
        <div className="cart-body">
          {cartItems.length === 0 ? (
            <div className="cart-empty-state">
              <div className="empty-cart-icon">
                <FaBurger size={56} />
              </div>
              <h3>Your Cart is Empty</h3>
              <p>Explore our mouthwatering burgers, crispy fries, and refreshing drinks to add to your order.</p>
              <button className="btn btn-primary mt-2" onClick={onClose}>
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item-row">
                  <img src={item.image} alt={item.name} className="cart-item-thumb" />
                  
                  <div className="cart-item-info">
                    <h4 className="cart-item-name">{item.name}</h4>
                    <span className="cart-item-unit-price">
                      {RESTAURANT_INFO.currencySymbol} {item.price.toLocaleString()}
                    </span>

                    <div className="cart-quantity-controls">
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        <FaMinus size={12} />
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        <FaPlus size={12} />
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-actions">
                    <span className="cart-item-subtotal">
                      {RESTAURANT_INFO.currencySymbol} {(item.price * item.quantity).toLocaleString()}
                    </span>
                    <button
                      className="cart-remove-btn"
                      onClick={() => onRemoveItem(item.id)}
                      title="Remove item"
                      aria-label={`Remove ${item.name}`}
                    >
                      <FaTrash size={15} />
                    </button>
                  </div>
                </div>
              ))}

              <div className="cart-clear-row">
                <button className="btn-clear-cart" onClick={onClearCart}>
                  Clear entire cart
                </button>
              </div>

              {/* Customer Details & Checkout Form */}
              <div className="checkout-details-section">
                <h4 className="checkout-section-title">Delivery Details</h4>

                {/* Delivery Type Selector */}
                <div className="order-type-switch">
                  <button
                    type="button"
                    className={`type-tab ${orderType === 'delivery' ? 'active' : ''}`}
                    onClick={() => setOrderType('delivery')}
                  >
                    <FaTruck size={16} />
                    <span>Home Delivery</span>
                  </button>
                  <button
                    type="button"
                    className={`type-tab ${orderType === 'takeaway' ? 'active' : ''}`}
                    onClick={() => setOrderType('takeaway')}
                  >
                    <FaBurger size={16} />
                    <span>Takeaway / Pickup</span>
                  </button>
                </div>

                <div className="checkout-inputs-form">
                  <div className="checkout-field">
                    <label>Your Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Muhammad Raheem"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="checkout-input"
                    />
                  </div>

                  <div className="checkout-field">
                    <label>WhatsApp / Phone Number *</label>
                    <input
                      type="tel"
                      placeholder="e.g. 0300 1234567"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="checkout-input"
                    />
                  </div>

                  {orderType === 'delivery' && (
                    <div className="checkout-field">
                      <label>Delivery Address in Lahore *</label>
                      <textarea
                        rows={2}
                        placeholder="House #, Street, Block, Area (e.g. Gulberg III, Lahore)"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        className="checkout-textarea"
                      ></textarea>
                    </div>
                  )}

                  <div className="checkout-field">
                    <label>Special Instructions (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. Extra garlic mayo, no pickles"
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      className="checkout-input"
                    />
                  </div>
                </div>

                {validationError && (
                  <div className="cart-error-banner">
                    ⚠️ {validationError}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer with Totals and WhatsApp Checkout */}
        {cartItems.length > 0 && (
          <div className="cart-footer">
            {/* Calculation Breakdown */}
            <div className="cart-totals-breakdown">
              <div className="total-row">
                <span>Items Subtotal:</span>
                <span>{RESTAURANT_INFO.currencySymbol} {subtotal.toLocaleString()}</span>
              </div>
              <div className="total-row">
                <span>
                  Delivery Fee {orderType === 'delivery' && isFreeDelivery && <span className="free-badge">FREE</span>}:
                </span>
                <span>
                  {orderType === 'takeaway'
                    ? 'Rs. 0 (Pickup)'
                    : isFreeDelivery
                    ? 'Rs. 0'
                    : `${RESTAURANT_INFO.currencySymbol} ${deliveryFee}`}
                </span>
              </div>
              <div className="total-row grand-total-row">
                <span>Total Amount:</span>
                <span className="grand-total-val">
                  {RESTAURANT_INFO.currencySymbol} {total.toLocaleString()} PKR
                </span>
              </div>
            </div>

            {/* WhatsApp Checkout Button */}
            <button
              className="btn btn-whatsapp btn-block btn-lg checkout-btn"
              onClick={handleWhatsAppCheckout}
            >
              <FaWhatsapp size={22} />
              <span>Checkout via WhatsApp</span>
            </button>

            {/* Owner Note Indicator */}
            <div className="whatsapp-notice-card">
              <span className="notice-icon">💬</span>
              <p className="notice-text">
                Orders are sent directly to the restaurant WhatsApp: <strong>{RESTAURANT_INFO.whatsappDisplay}</strong>. (Easily customizable in <code>src/config/restaurantInfo.js</code>)
              </p>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
