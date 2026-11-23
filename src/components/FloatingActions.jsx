import { useState, useEffect } from 'react';
import { FaShoppingCart, FaWhatsapp, FaArrowRight } from './Icons';
import { RESTAURANT_INFO } from '../config/restaurantInfo';

export default function FloatingActions({ cartCount, onOpenCart }) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="floating-actions-container">
      {/* Scroll to Top */}
      {showBackToTop && (
        <button
          className="floating-btn back-to-top-btn"
          onClick={scrollToTop}
          title="Scroll to Top"
          aria-label="Scroll to top of page"
        >
          <span style={{ transform: 'rotate(-90deg)', display: 'inline-block' }}>
            <FaArrowRight size={16} />
          </span>
        </button>
      )}

      {/* Direct WhatsApp Quick Chat */}
      <a
        href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent("Assalam o Alaikum Raheem Burger! I want to place an order.")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn floating-whatsapp-btn"
        title="Chat on WhatsApp"
        aria-label="Order or Chat on WhatsApp"
      >
        <FaWhatsapp size={26} />
        <span className="floating-tooltip">Order on WhatsApp</span>
      </a>

      {/* Floating Cart Launcher */}
      <button
        className="floating-btn floating-cart-btn"
        onClick={onOpenCart}
        title="View Cart"
        aria-label="Open Cart Drawer"
      >
        <FaShoppingCart size={22} />
        {cartCount > 0 && <span className="floating-badge-count">{cartCount}</span>}
        <span className="floating-tooltip">View Cart ({cartCount})</span>
      </button>
    </div>
  );
}
