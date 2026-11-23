import { useState } from 'react';
import { POPULAR_MENU, CATEGORIES } from '../data/menuData';
import { FaBurger, FaFire, FaStar, FaShoppingCart, FaPlus, FaCheckCircle } from './Icons';
import { RESTAURANT_INFO } from '../config/restaurantInfo';

export default function PopularMenu({ onAddToCart, cartItems }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);

  const filteredItems = POPULAR_MENU.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (item) => {
    onAddToCart(item);
    setRecentlyAddedId(item.id);
    setTimeout(() => {
      setRecentlyAddedId(null);
    }, 1200);
  };

  const getItemQuantityInCart = (itemId) => {
    const found = cartItems.find((i) => i.id === itemId);
    return found ? found.quantity : 0;
  };

  return (
    <section id="menu" className="menu-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-center">
          <div className="section-badge">
            <FaBurger size={14} />
            <span>Mouthwatering Selection</span>
          </div>
          <h2 className="section-title">
            Our <span className="text-gradient-red">Popular Menu</span>
          </h2>
          <p className="section-subtitle">
            Every burger is made to order with toasted brioche buns, secret sauce recipes, and fresh ingredients.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="menu-controls-wrapper">
          {/* Category Tabs */}
          <div className="category-tabs">
            {CATEGORIES.filter(cat => cat.id !== 'deals').map((cat) => (
              <button
                key={cat.id}
                className={`category-tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="menu-search-box">
            <input
              type="text"
              placeholder="Search burgers, sides, drinks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="menu-search-input"
            />
            {searchQuery && (
              <button className="search-clear-btn" onClick={() => setSearchQuery('')}>
                ×
              </button>
            )}
          </div>
        </div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="no-items-found">
            <p>No items found matching "{searchQuery}". Try another search or filter.</p>
            <button className="btn btn-secondary btn-sm" onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="menu-grid">
            {filteredItems.map((item) => {
              const qtyInCart = getItemQuantityInCart(item.id);
              const isAddedJustNow = recentlyAddedId === item.id;

              return (
                <div key={item.id} className="food-card">
                  {/* Card Media / Image */}
                  <div className="food-card-media">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="food-card-img"
                    />

                    {/* Top Badges */}
                    <div className="card-badge-top-left">
                      {item.badge && <span className="card-badge">{item.badge}</span>}
                    </div>

                    {item.spicy && (
                      <div className="card-badge-spicy" title="Spicy & Tangy">
                        <FaFire size={12} />
                        <span>Spicy</span>
                      </div>
                    )}

                    {/* Floating Rating Pill */}
                    <div className="card-rating-pill">
                      <FaStar size={13} className="text-yellow" />
                      <span>{item.rating}</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="food-card-body">
                    <div className="food-tags">
                      {item.tags.map((tag, idx) => (
                        <span key={idx} className="food-tag-pill">{tag}</span>
                      ))}
                    </div>

                    <h3 className="food-card-title">{item.name}</h3>
                    <p className="food-card-desc">{item.description}</p>

                    {/* Price & Action Row */}
                    <div className="food-card-footer">
                      <div className="food-price-box">
                        <span className="price-currency">{RESTAURANT_INFO.currencySymbol}</span>
                        <span className="price-amount">{item.price.toLocaleString()}</span>
                      </div>

                      <button
                        className={`add-to-cart-btn ${isAddedJustNow ? 'added-success' : ''}`}
                        onClick={() => handleAddToCart(item)}
                        aria-label={`Add ${item.name} to cart`}
                      >
                        {isAddedJustNow ? (
                          <>
                            <FaCheckCircle size={16} />
                            <span>Added!</span>
                          </>
                        ) : qtyInCart > 0 ? (
                          <>
                            <FaShoppingCart size={16} />
                            <span>In Cart ({qtyInCart})</span>
                          </>
                        ) : (
                          <>
                            <FaPlus size={14} />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
