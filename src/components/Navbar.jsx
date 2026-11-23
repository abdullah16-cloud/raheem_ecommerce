import { useState, useEffect } from 'react';
import { FaBurger, FaShoppingCart, FaBars, FaTimes, FaPhoneAlt, FaWhatsapp } from './Icons';
import { RESTAURANT_INFO } from '../config/restaurantInfo';

export default function Navbar({ cartCount, onOpenCart }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Update active section based on scroll
      const sections = ['home', 'menu', 'deals', 'about', 'gallery', 'reviews', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'deals', label: 'Deals & Offers' },
    { id: 'about', label: 'About Us' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      {/* Top Announcement Bar */}
      <div className="top-banner">
        <div className="top-banner-content container">
          <div className="top-banner-left">
            <span className="badge-pulse">HOT</span>
            <span>🔥 Free Delivery on orders over Rs. 1,500! Order via WhatsApp now.</span>
          </div>
          <div className="top-banner-right">
            <a href={`tel:${RESTAURANT_INFO.phone}`} className="top-phone">
              <FaPhoneAlt size={12} />
              <span>{RESTAURANT_INFO.phone}</span>
            </a>
            <span className="top-divider">|</span>
            <span className="top-hours">Open Daily: 12:00 PM – 03:00 AM</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar-container container">
        {/* Brand Logo */}
        <div className="brand-logo" onClick={() => scrollToSection('home')}>
          <div className="brand-icon-wrapper">
            <FaBurger size={28} className="brand-icon" />
          </div>
          <div className="brand-text">
            <span className="brand-name">RAHEEM</span>
            <span className="brand-tag">BURGER</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <ul className="nav-links desktop-only">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                className={`nav-link-btn ${activeSection === link.id ? 'active' : ''}`}
                onClick={() => scrollToSection(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Action Buttons: Cart & Order Now */}
        <div className="nav-actions">
          {/* Cart Button */}
          <button
            className="cart-trigger-btn"
            onClick={onOpenCart}
            aria-label="Open Shopping Cart"
            title="View Cart"
          >
            <div className="cart-icon-box">
              <FaShoppingCart size={20} />
              {cartCount > 0 && <span className="cart-badge-count">{cartCount}</span>}
            </div>
            <span className="cart-label desktop-only">Cart</span>
          </button>

          {/* Order Now CTA */}
          <button
            className="btn btn-primary order-btn desktop-only"
            onClick={() => scrollToSection('menu')}
          >
            <span>Order Now</span>
            <span className="btn-glow"></span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            className="mobile-toggle-btn mobile-only"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-inner container">
          <ul className="mobile-nav-links">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={() => scrollToSection(link.id)}
                >
                  <span>{link.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer-footer">
            <button
              className="btn btn-primary btn-block mb-3"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart();
              }}
            >
              <FaShoppingCart size={18} />
              <span>View Cart ({cartCount} items)</span>
            </button>

            <a
              href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-block"
            >
              <FaWhatsapp size={18} />
              <span>Direct WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
