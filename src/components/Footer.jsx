import { RESTAURANT_INFO } from '../config/restaurantInfo';
import { FaBurger, FaInstagram, FaFacebookF, FaTiktok, FaWhatsapp, FaMapMarkerAlt, FaPhoneAlt, FaClock, FaHeart, FaArrowRight } from './Icons';

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 80;
      const pos = el.getBoundingClientRect().top + window.pageYOffset - navOffset;
      window.scrollTo({ top: pos, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer-section">
      <div className="container">
        {/* Main Footer Columns */}
        <div className="footer-main-grid">
          {/* Col 1: Brand Info & Socials */}
          <div className="footer-col brand-col">
            <div className="brand-logo footer-logo" onClick={() => scrollTo('home')}>
              <div className="brand-icon-wrapper">
                <FaBurger size={26} className="brand-icon" />
              </div>
              <div className="brand-text">
                <span className="brand-name">RAHEEM</span>
                <span className="brand-tag">BURGER</span>
              </div>
            </div>

            <p className="footer-brand-desc">
              {RESTAURANT_INFO.description}
            </p>

            <div className="footer-social-links">
              <a
                href={RESTAURANT_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn instagram"
                aria-label="Instagram"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href={RESTAURANT_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn facebook"
                aria-label="Facebook"
              >
                <FaFacebookF size={18} />
              </a>
              <a
                href={RESTAURANT_INFO.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn tiktok"
                aria-label="TikTok"
              >
                <FaTiktok size={18} />
              </a>
              <a
                href={RESTAURANT_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn whatsapp"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={18} />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links-list">
              <li>
                <button onClick={() => scrollTo('home')} className="footer-nav-link">
                  <FaArrowRight size={12} />
                  <span>Home</span>
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('menu')} className="footer-nav-link">
                  <FaArrowRight size={12} />
                  <span>Popular Menu</span>
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('deals')} className="footer-nav-link">
                  <FaArrowRight size={12} />
                  <span>Special Deals</span>
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('about')} className="footer-nav-link">
                  <FaArrowRight size={12} />
                  <span>About Us</span>
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('gallery')} className="footer-nav-link">
                  <FaArrowRight size={12} />
                  <span>Food Gallery</span>
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('reviews')} className="footer-nav-link">
                  <FaArrowRight size={12} />
                  <span>Customer Reviews</span>
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('contact')} className="footer-nav-link">
                  <FaArrowRight size={12} />
                  <span>Contact & Map</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Menu Picks */}
          <div className="footer-col">
            <h4 className="footer-heading">Best Sellers</h4>
            <ul className="footer-menu-picks">
              <li>
                <span className="pick-name">Zinger Burger Supreme</span>
                <span className="pick-price">Rs. 480</span>
              </li>
              <li>
                <span className="pick-name">Double Patty Smash Burger</span>
                <span className="pick-price">Rs. 750</span>
              </li>
              <li>
                <span className="pick-name">Prime Smoked Beef Burger</span>
                <span className="pick-price">Rs. 580</span>
              </li>
              <li>
                <span className="pick-name">Loaded Beast Fries</span>
                <span className="pick-price">Rs. 450</span>
              </li>
              <li>
                <span className="pick-name">Family Special Deal</span>
                <span className="pick-price">Rs. 2,199</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Hours */}
          <div className="footer-col contact-col">
            <h4 className="footer-heading">Store Information</h4>
            <div className="footer-info-item">
              <FaMapMarkerAlt size={16} className="text-red" />
              <span>{RESTAURANT_INFO.address}</span>
            </div>
            <div className="footer-info-item">
              <FaPhoneAlt size={15} className="text-yellow" />
              <a href={`tel:${RESTAURANT_INFO.phone}`} className="footer-phone-link">
                {RESTAURANT_INFO.phone}
              </a>
            </div>
            <div className="footer-info-item">
              <FaClock size={15} className="text-red" />
              <div>
                <span>{RESTAURANT_INFO.openingHours.weekdays}</span>
                <br />
                <span>{RESTAURANT_INFO.openingHours.weekends}</span>
              </div>
            </div>

            <div className="footer-halal-badge">
              <span>⭐ 100% Certified Halal & Hygienic Kitchen</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className="footer-bottom-bar">
          <p className="copyright-text">
            © {new Date().getFullYear()} <strong>{RESTAURANT_INFO.name}</strong>. All Rights Reserved. Built with pride in Lahore.
          </p>
          <p className="developer-tag">
            Designed for <span>Raheem Burger</span> with <FaHeart size={13} className="text-red" />
          </p>
        </div>
      </div>
    </footer>
  );
}
