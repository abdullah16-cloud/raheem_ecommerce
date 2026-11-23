import { FaBurger, FaFire, FaTruck, FaStar, FaArrowRight, FaAward } from './Icons';
import { RESTAURANT_INFO } from '../config/restaurantInfo';

export default function Hero({ onOpenCart }) {
  const scrollTo = (id) => {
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
    <section id="home" className="hero-section">
      {/* Background Decorative Elements */}
      <div className="hero-bg-glow glow-red"></div>
      <div className="hero-bg-glow glow-yellow"></div>
      <div className="hero-grid-pattern"></div>

      <div className="container hero-container">
        {/* Left Column: Text Content */}
        <div className="hero-text-content">
          <div className="hero-tagline-pill">
            <span className="pill-icon"><FaFire size={14} /></span>
            <span className="pill-text">THE ULTIMATE GOURMET FAST-FOOD EXPERIENCE</span>
          </div>

          <h1 className="hero-title">
            Welcome to <br />
            <span className="highlight-text">Raheem Burger</span>
          </h1>

          <p className="hero-subtitle">
            Fresh, Juicy & Delicious Burgers
          </p>

          <p className="hero-description">
            Flame-grilled prime cuts, crispy golden zingers, melted farmhouse cheddar, and house-made artisan sauces — crafted fresh daily in Lahore with 100% Halal certified ingredients.
          </p>

          {/* Action CTAs */}
          <div className="hero-cta-group">
            <button
              className="btn btn-primary btn-lg"
              onClick={() => scrollTo('menu')}
            >
              <span>Explore Menu</span>
              <FaArrowRight size={18} />
            </button>

            <button
              className="btn btn-secondary btn-lg"
              onClick={() => scrollTo('deals')}
            >
              <FaAward size={18} />
              <span>Special Deals</span>
            </button>
          </div>

          {/* Trust Highlights */}
          <div className="hero-trust-metrics">
            <div className="metric-item">
              <div className="metric-icon-box">
                <FaStar size={18} className="text-yellow" />
              </div>
              <div className="metric-text">
                <span className="metric-value">4.9 / 5.0</span>
                <span className="metric-label">2,500+ Happy Reviews</span>
              </div>
            </div>

            <div className="metric-divider"></div>

            <div className="metric-item">
              <div className="metric-icon-box">
                <FaTruck size={18} className="text-red" />
              </div>
              <div className="metric-text">
                <span className="metric-value">30 Mins</span>
                <span className="metric-label">Lightning Fast Delivery</span>
              </div>
            </div>

            <div className="metric-divider"></div>

            <div className="metric-item">
              <div className="metric-icon-box">
                <FaBurger size={18} className="text-yellow" />
              </div>
              <div className="metric-text">
                <span className="metric-value">100% Halal</span>
                <span className="metric-label">Fresh Daily Prep</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Burger Showcase with Floating Badges */}
        <div className="hero-visual-wrapper">
          <div className="hero-image-aura"></div>
          
          <div className="hero-image-container">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85"
              alt="Raheem Burger Signature Smashed Burger"
              className="hero-main-burger-img"
            />
          </div>

          {/* Floating Badge 1: Starting Price */}
          <div className="floating-badge badge-price">
            <span className="badge-sub">Starting from</span>
            <span className="badge-main">Rs. 420</span>
          </div>

          {/* Floating Badge 2: Premium Halal */}
          <div className="floating-badge badge-quality">
            <div className="badge-quality-icon">
              <FaAward size={20} />
            </div>
            <div>
              <span className="badge-quality-title">100% Prime Cuts</span>
              <span className="badge-quality-sub">Gourmet Taste</span>
            </div>
          </div>

          {/* Floating Badge 3: Sizzle Tag */}
          <div className="floating-badge badge-sizzle">
            <FaFire size={16} className="text-red pulse-anim" />
            <span>Sizzling Hot</span>
          </div>
        </div>
      </div>
    </section>
  );
}
