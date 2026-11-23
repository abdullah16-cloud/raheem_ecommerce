import { useState } from 'react';
import { GALLERY_ITEMS } from '../data/galleryData';
import { FaBurger, FaTimes, FaFire } from './Icons';

export default function FoodGallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  const filters = ['All', 'Burgers', 'Sides', 'Kitchen'];

  const filteredGallery = GALLERY_ITEMS.filter((item) => {
    if (activeFilter === 'All') return true;
    return item.category === activeFilter;
  });

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-center">
          <div className="section-badge">
            <FaBurger size={14} />
            <span>Feast With Your Eyes</span>
          </div>
          <h2 className="section-title">
            Our Food <span className="text-gradient-red">Gallery</span>
          </h2>
          <p className="section-subtitle">
            Take a sneak peek into our kitchen creations. Freshly prepared, sizzling hot, and loaded with gourmet goodness.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="gallery-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`gallery-filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className="gallery-item-card"
              onClick={() => setSelectedImage(item)}
              role="button"
              tabIndex={0}
              aria-label={`View larger image of ${item.title}`}
            >
              <div className="gallery-img-wrapper">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="gallery-thumb"
                />
                <div className="gallery-overlay">
                  <span className="gallery-category-pill">{item.category}</span>
                  <h3 className="gallery-title">{item.title}</h3>
                  <p className="gallery-subtitle">{item.subtitle}</p>
                  <span className="gallery-click-hint">Click to enlarge</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div className="lightbox-backdrop" onClick={() => setSelectedImage(null)}>
            <div className="lightbox-modal" onClick={(e) => e.stopPropagation()}>
              <button
                className="lightbox-close-btn"
                onClick={() => setSelectedImage(null)}
                aria-label="Close image popup"
              >
                <FaTimes size={20} />
              </button>

              <div className="lightbox-img-box">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="lightbox-img"
                />
              </div>

              <div className="lightbox-caption">
                <div className="d-flex justify-between align-center mb-1">
                  <span className="gallery-category-pill">{selectedImage.category}</span>
                  <div className="d-flex align-center gap-1 text-yellow">
                    <FaFire size={14} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Raheem Signature</span>
                  </div>
                </div>
                <h3 className="lightbox-title">{selectedImage.title}</h3>
                <p className="lightbox-desc">{selectedImage.subtitle}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
