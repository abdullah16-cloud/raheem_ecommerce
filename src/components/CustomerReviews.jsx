import { useState } from 'react';
import { INITIAL_REVIEWS } from '../data/reviewsData';
import { FaStar, FaQuoteLeft, FaCheckCircle, FaHeart, FaPlus, FaTimes } from './Icons';

export default function CustomerReviews() {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    city: '',
    rating: 5,
    title: '',
    comment: '',
    favoriteDish: ''
  });
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const handleRatingChange = (stars) => {
    setNewReview({ ...newReview, rating: stars });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;

    const reviewToAdd = {
      id: Date.now(),
      name: newReview.name,
      city: newReview.city || 'Lahore, Pakistan',
      avatar: `https://images.unsplash.com/photo-${1535713875002 + Math.floor(Math.random() * 1000)}?auto=format&fit=crop&w=200&q=80`,
      rating: newReview.rating,
      date: 'Just now',
      title: newReview.title || 'Incredible experience!',
      comment: newReview.comment,
      favoriteDish: newReview.favoriteDish || 'Zinger Burger'
    };

    setReviews([reviewToAdd, ...reviews]);
    setSubmittedMessage(true);
    setTimeout(() => {
      setSubmittedMessage(false);
      setIsModalOpen(false);
      setNewReview({
        name: '',
        city: '',
        rating: 5,
        title: '',
        comment: '',
        favoriteDish: ''
      });
    }, 1500);
  };

  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-center">
          <div className="section-badge">
            <FaHeart size={14} />
            <span>Real Words From Real Foodies</span>
          </div>
          <h2 className="section-title">
            What Our <span className="text-gradient-yellow">Customers Say</span>
          </h2>
          <p className="section-subtitle">
            Don't just take our word for it. Hear what burger enthusiasts across Lahore have to say about Raheem Burger.
          </p>
        </div>

        {/* Aggregate Score Card */}
        <div className="reviews-overview-card">
          <div className="overview-score-box">
            <span className="big-score">4.9</span>
            <div className="score-stars">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} size={18} className="text-yellow" filled={true} />
              ))}
            </div>
            <span className="score-subtext">Based on 2,500+ verified ratings</span>
          </div>

          <div className="overview-divider"></div>

          <div className="overview-highlights">
            <div className="highlight-pill">
              <FaCheckCircle size={16} className="text-yellow" />
              <span>98% Freshness Rating</span>
            </div>
            <div className="highlight-pill">
              <FaCheckCircle size={16} className="text-yellow" />
              <span>Under 30-min Delivery</span>
            </div>
            <div className="highlight-pill">
              <FaCheckCircle size={16} className="text-yellow" />
              <span>100% Halal Certified</span>
            </div>
          </div>

          <div className="overview-cta">
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setIsModalOpen(true)}
            >
              <FaPlus size={14} />
              <span>Write a Review</span>
            </button>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="reviews-grid">
          {reviews.map((rev) => (
            <div key={rev.id} className="review-card">
              <div className="review-card-top">
                <div className="reviewer-info">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="reviewer-avatar"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80";
                    }}
                  />
                  <div>
                    <h3 className="reviewer-name">{rev.name}</h3>
                    <span className="reviewer-city">{rev.city}</span>
                  </div>
                </div>

                <div className="review-quote-icon">
                  <FaQuoteLeft size={24} />
                </div>
              </div>

              {/* Stars & Date */}
              <div className="review-meta-row">
                <div className="star-rating-box">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      size={14}
                      className={i < rev.rating ? "text-yellow" : "text-muted"}
                      filled={i < rev.rating}
                    />
                  ))}
                </div>
                <span className="review-date">{rev.date}</span>
              </div>

              <h4 className="review-title">{rev.title}</h4>
              <p className="review-comment">"{rev.comment}"</p>

              {rev.favoriteDish && (
                <div className="review-fav-dish">
                  <span className="fav-label">Favorite:</span>
                  <span className="fav-dish-name">{rev.favoriteDish}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Modal: Write a review */}
        {isModalOpen && (
          <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
            <div className="review-modal-box" onClick={(e) => e.stopPropagation()}>
              <button
                className="modal-close-btn"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close review dialog"
              >
                <FaTimes size={18} />
              </button>

              <h3 className="modal-heading">Leave a Customer Review</h3>
              <p className="modal-sub">Tell the Raheem Burger team about your dining experience!</p>

              {submittedMessage ? (
                <div className="review-success-alert">
                  <FaCheckCircle size={36} className="text-yellow mb-2" />
                  <h4>Thank you!</h4>
                  <p>Your review has been successfully published to the live demo.</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="review-form">
                  <div className="form-group">
                    <label>Your Rating</label>
                    <div className="star-select-row">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className="star-btn"
                          onClick={() => handleRatingChange(star)}
                        >
                          <FaStar
                            size={24}
                            className={star <= newReview.rating ? "text-yellow" : "text-muted"}
                            filled={star <= newReview.rating}
                          />
                        </button>
                      ))}
                      <span className="selected-rating-text">{newReview.rating} of 5 Stars</span>
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ali Khan"
                        value={newReview.name}
                        onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label>Area / City</label>
                      <input
                        type="text"
                        placeholder="e.g. Gulberg, Lahore"
                        value={newReview.city}
                        onChange={(e) => setNewReview({ ...newReview, city: e.target.value })}
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Favorite Burger or Dish</label>
                    <input
                      type="text"
                      placeholder="e.g. Zinger Burger with Peri Fries"
                      value={newReview.favoriteDish}
                      onChange={(e) => setNewReview({ ...newReview, favoriteDish: e.target.value })}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label>Review Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Crispy, fresh, and delicious!"
                      value={newReview.title}
                      onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label>Your Feedback / Comments *</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Write your review here..."
                      value={newReview.comment}
                      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                      className="form-textarea"
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary btn-block">
                    Submit Review
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
