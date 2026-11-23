import { useState } from 'react';
import { RESTAURANT_INFO } from '../config/restaurantInfo';
import { FaMapMarkerAlt, FaPhoneAlt, FaClock, FaWhatsapp, FaCheckCircle, FaArrowRight } from './Icons';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Please enter your name.';
    if (!formData.phone.trim()) {
      errors.phone = 'Please enter your phone or WhatsApp number.';
    } else if (formData.phone.trim().length < 8) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.message.trim()) errors.message = 'Please write your message or query.';
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validate();
    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      setSubmitted(true);
      setTimeout(() => {
        setFormData({
          name: '',
          phone: '',
          email: '',
          subject: 'General Inquiry',
          message: ''
        });
      }, 500);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-center">
          <div className="section-badge">
            <FaPhoneAlt size={14} />
            <span>Get in Touch</span>
          </div>
          <h2 className="section-title">
            Visit Us or <span className="text-gradient-red">Contact Us</span>
          </h2>
          <p className="section-subtitle">
            Have questions, feedback, or need bulk party catering? Drop us a line or visit our restaurant.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Contact Cards & Info */}
          <div className="contact-info-col">
            <div className="restaurant-card-highlight">
              <h3 className="restaurant-name">{RESTAURANT_INFO.name}</h3>
              <p className="restaurant-tagline">{RESTAURANT_INFO.tagline}</p>
              <div className="owner-notice-pill">
                <span>💡 Demo Notice: Contact info can be modified in <code>restaurantInfo.js</code></span>
              </div>
            </div>

            <div className="contact-info-cards">
              {/* Address Card */}
              <div className="info-card">
                <div className="info-icon-wrapper icon-red">
                  <FaMapMarkerAlt size={22} />
                </div>
                <div className="info-card-text">
                  <h4 className="info-title">Our Location</h4>
                  <p className="info-desc">{RESTAURANT_INFO.address}</p>
                  <span className="info-note">Dine-in, Takeaway & Curbside Pickup Available</span>
                </div>
              </div>

              {/* Phone Card */}
              <div className="info-card">
                <div className="info-icon-wrapper icon-yellow">
                  <FaPhoneAlt size={20} />
                </div>
                <div className="info-card-text">
                  <h4 className="info-title">Call For Orders</h4>
                  <p className="info-desc">
                    <a href={`tel:${RESTAURANT_INFO.phone}`} className="contact-link">
                      {RESTAURANT_INFO.phone}
                    </a>
                  </p>
                  <p className="info-desc">
                    <a href={`tel:${RESTAURANT_INFO.alternatePhone}`} className="contact-link">
                      {RESTAURANT_INFO.alternatePhone}
                    </a>
                  </p>
                </div>
              </div>

              {/* Opening Hours Card */}
              <div className="info-card">
                <div className="info-icon-wrapper icon-red">
                  <FaClock size={20} />
                </div>
                <div className="info-card-text">
                  <h4 className="info-title">Opening Hours</h4>
                  <p className="info-desc">{RESTAURANT_INFO.openingHours.weekdays}</p>
                  <p className="info-desc">{RESTAURANT_INFO.openingHours.weekends}</p>
                  <span className="info-note text-yellow">{RESTAURANT_INFO.openingHours.delivery}</span>
                </div>
              </div>

              {/* WhatsApp Quick Connect Card */}
              <div className="info-card whatsapp-special-card">
                <div className="info-icon-wrapper icon-green">
                  <FaWhatsapp size={22} />
                </div>
                <div className="info-card-text">
                  <h4 className="info-title">Instant WhatsApp Support</h4>
                  <p className="info-desc">Chat directly with the manager for orders or reservations.</p>
                  <a
                    href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent("Hi Raheem Burger! I would like to inquire about...")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp-inline-btn"
                  >
                    <span>Message {RESTAURANT_INFO.whatsappDisplay}</span>
                    <FaArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-form-col">
            <div className="contact-form-card">
              <h3 className="form-card-title">Send Us a Message</h3>
              <p className="form-card-sub">
                Fill in the form below and our kitchen team will reply right away.
              </p>

              {submitted ? (
                <div className="form-success-box">
                  <FaCheckCircle size={44} className="text-yellow mb-3" />
                  <h4>Message Sent Successfully!</h4>
                  <p>
                    Thank you for contacting <strong>{RESTAURANT_INFO.name}</strong>. Our representative will contact you via WhatsApp or call shortly.
                  </p>
                  <button
                    className="btn btn-secondary mt-3"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name">Your Name *</label>
                    <input
                      id="name"
                      type="text"
                      className={`form-input ${formErrors.name ? 'is-invalid' : ''}`}
                      placeholder="e.g. Raheem Khan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    {formErrors.name && <span className="error-text">{formErrors.name}</span>}
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label htmlFor="phone">Phone / WhatsApp *</label>
                      <input
                        id="phone"
                        type="tel"
                        className={`form-input ${formErrors.phone ? 'is-invalid' : ''}`}
                        placeholder="0300 1234567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                      {formErrors.phone && <span className="error-text">{formErrors.phone}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email (Optional)</label>
                      <input
                        id="email"
                        type="email"
                        className="form-input"
                        placeholder="you@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <select
                      id="subject"
                      className="form-select"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Order Tracking">Order Status / Tracking</option>
                      <option value="Party & Catering">Party / Event Catering</option>
                      <option value="Feedback & Suggestions">Feedback & Suggestions</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Your Message *</label>
                    <textarea
                      id="message"
                      rows={4}
                      className={`form-textarea ${formErrors.message ? 'is-invalid' : ''}`}
                      placeholder="Type your message, query, or feedback here..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    ></textarea>
                    {formErrors.message && <span className="error-text">{formErrors.message}</span>}
                  </div>

                  <button type="submit" className="btn btn-primary btn-block">
                    <span>Send Message</span>
                    <FaArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="map-wrapper">
          <div className="map-header">
            <FaMapMarkerAlt size={18} className="text-red" />
            <span>Find {RESTAURANT_INFO.name} on Google Maps (Gulberg III, Lahore)</span>
          </div>
          <iframe
            title="Raheem Burger Location Map"
            src={RESTAURANT_INFO.mapEmbedUrl}
            width="100%"
            height="340"
            style={{ border: 0, display: 'block' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
