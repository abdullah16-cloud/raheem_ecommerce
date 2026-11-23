import { FaBurger, FaAward, FaHeart, FaTruck, FaCheckCircle, FaStar } from './Icons';

export default function AboutUs() {
  const pillars = [
    {
      icon: <FaAward size={26} />,
      title: "Fresh Ingredients Daily",
      desc: "We never use frozen patties. Our chicken and prime beef are sourced fresh each morning from certified local suppliers."
    },
    {
      icon: <FaBurger size={26} />,
      title: "Signature Secret Recipe",
      desc: "Our proprietary 11-spice marinade and slow-simmered sauces create an unmistakable depth of fiery, rich flavor."
    },
    {
      icon: <FaCheckCircle size={26} />,
      title: "100% Halal & Hygienic",
      desc: "Operating an open, ultra-hygienic stainless steel kitchen inspected under strict food safety and Halal standards."
    },
    {
      icon: <FaHeart size={26} />,
      title: "Customer Satisfaction",
      desc: "Over 50,000 satisfied burger lovers served across Lahore with passionate hospitality and prompt care."
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: Visual Showcase Collage */}
          <div className="about-visuals">
            <div className="about-main-img-box">
              <img
                src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80"
                alt="Chefs preparing Raheem Burger"
                className="about-main-img"
              />
            </div>

            <div className="about-secondary-img-box">
              <img
                src="https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80"
                alt="Gourmet Burger Assembly"
                className="about-secondary-img"
              />
            </div>

            {/* Experience Floating Badge */}
            <div className="about-experience-card">
              <span className="exp-number">5+</span>
              <div className="exp-text">
                <span className="exp-strong">Years of</span>
                <span>Burger Mastery</span>
              </div>
            </div>
          </div>

          {/* Right Column: Story & Highlights */}
          <div className="about-content">
            <div className="section-badge">
              <FaBurger size={14} />
              <span>Our Passion & Story</span>
            </div>

            <h2 className="section-title">
              Crafting Lahore's Most <br />
              <span className="text-gradient-red">Irresistible Burgers</span>
            </h2>

            <p className="about-lead">
              At <strong>Raheem Burger</strong>, burger-making isn't just fast food — it's an art form perfected with love, precision, and relentless quality.
            </p>

            <p className="about-body">
              Founded with a humble grill and an obsessive devotion to authentic flavor, we set out to redefine what a burger should taste like: butter-toasted brioche buns, genuine caramelized crust on prime halal beef, crispy gold chicken fillets, and luscious signature sauces crafted in-house.
            </p>

            {/* Core Pillars Grid */}
            <div className="about-pillars-grid">
              {pillars.map((pillar, idx) => (
                <div key={idx} className="about-pillar-card">
                  <div className="pillar-icon-box">{pillar.icon}</div>
                  <div>
                    <h3 className="pillar-title">{pillar.title}</h3>
                    <p className="pillar-desc">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Row */}
            <div className="about-stats-row">
              <div className="about-stat">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Burgers Served</span>
              </div>
              <div className="stat-separator"></div>
              <div className="about-stat">
                <span className="stat-number">4.9 ★</span>
                <span className="stat-label">Google & Foodpanda Rating</span>
              </div>
              <div className="stat-separator"></div>
              <div className="about-stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Halal & Fresh Daily</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
