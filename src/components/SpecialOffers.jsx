import { SPECIAL_OFFERS } from '../data/menuData';
import { FaTag, FaCheckCircle, FaShoppingCart, FaFire, FaArrowRight } from './Icons';
import { RESTAURANT_INFO } from '../config/restaurantInfo';

export default function SpecialOffers({ onAddToCart }) {
  return (
    <section id="deals" className="deals-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-center">
          <div className="section-badge badge-warning">
            <FaTag size={14} />
            <span>Exclusive Savings & Combos</span>
          </div>
          <h2 className="section-title">
            Special <span className="text-gradient-yellow">Deals & Offers</span>
          </h2>
          <p className="section-subtitle">
            Premium fast food combos at unbeatable value. Perfect for solo treats or weekend feasts with friends & family.
          </p>
        </div>

        {/* Deals Cards Grid */}
        <div className="deals-grid">
          {SPECIAL_OFFERS.map((deal) => {
            const dealItem = {
              id: deal.id,
              name: deal.title,
              price: deal.price,
              image: deal.image,
              category: 'deals',
              description: deal.description
            };

            return (
              <div key={deal.id} className="deal-card">
                {/* Visual Header */}
                <div className="deal-card-media">
                  <img
                    src={deal.image}
                    alt={deal.title}
                    loading="lazy"
                    className="deal-card-img"
                  />
                  <div className="deal-discount-badge">
                    <span className="deal-savings-tag">{deal.savings}</span>
                  </div>
                  <div className="deal-ribbon">{deal.badge}</div>
                </div>

                {/* Deal Body */}
                <div className="deal-card-body">
                  <div className="deal-tagline">{deal.tagline}</div>
                  <h3 className="deal-title">{deal.title}</h3>
                  <p className="deal-desc">{deal.description}</p>

                  {/* Bullet Highlights */}
                  <ul className="deal-features-list">
                    {deal.features.map((feature, i) => (
                      <li key={i} className="deal-feature-item">
                        <FaCheckCircle size={15} className="text-yellow" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Pricing and Button */}
                  <div className="deal-footer">
                    <div className="deal-price-wrapper">
                      <div className="deal-original-price">
                        {RESTAURANT_INFO.currencySymbol} {deal.originalPrice.toLocaleString()}
                      </div>
                      <div className="deal-final-price">
                        {RESTAURANT_INFO.currencySymbol} {deal.price.toLocaleString()}
                      </div>
                    </div>

                    <button
                      className="btn btn-primary deal-order-btn"
                      onClick={() => onAddToCart(dealItem)}
                    >
                      <FaShoppingCart size={16} />
                      <span>Claim Deal</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Banner Alert */}
        <div className="deal-callout-banner">
          <div className="callout-content">
            <div className="callout-icon">
              <FaFire size={24} className="text-yellow" />
            </div>
            <div>
              <h4 className="callout-title">Planning a Party or Corporate Event?</h4>
              <p className="callout-text">
                Custom party boxes, bulk catering rates, and late-night deliveries are available. WhatsApp our team for instant quotations!
              </p>
            </div>
          </div>
          <a
            href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent("Hello Raheem Burger, I would like to inquire about party / bulk catering deals.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp callout-btn"
          >
            <span>WhatsApp Catering</span>
            <FaArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
