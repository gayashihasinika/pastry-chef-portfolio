
function Hero() {
  return (
    <section className="modern-hero" id="home">

      {/* Background decoration */}
      <div className="hero-decoration"></div>

      <div className="modern-hero-container">

        {/* Left content */}
        <div className="modern-hero-content">

          <div className="hero-label">
            <span className="label-line"></span>
            PROFESSIONAL PASTRY CHEF
          </div>

          <h1>
            The Art of
            <br />
            <span>Creating</span>
            <br />
            Beautiful
            <br />
            Desserts.
          </h1>

          <h2 className="modern-hero-name">
            Aruth Iran Hettiarachchi
          </h2>

          <p className="modern-hero-role">
            Pastry Chef <span>•</span> Pastry DCDP
          </p>

          <p className="modern-hero-description">
            Passionate about creating exceptional pastries
            and desserts. Combining creativity, professional
            experience and attention to detail to bring
            beautiful culinary creations to life.
          </p>

          <div className="modern-hero-buttons">

            <a href="#gallery" className="hero-primary-btn">
              Explore My Creations
              <span>↗</span>
            </a>

            <a href="#contact" className="hero-secondary-btn">
              Let's Connect
            </a>

          </div>

          <div className="hero-bottom-info">

            <div>
              <span className="hero-info-number">07</span>
              <span className="hero-info-text">
                Professional<br />Experiences
              </span>
            </div>

            <div className="hero-info-divider"></div>

            <div>
              <span className="hero-info-number">UAE</span>
              <span className="hero-info-text">
                International<br />Hospitality
              </span>
            </div>

          </div>

        </div>

        {/* Right image */}
        <div className="modern-hero-visual">

          <div className="hero-image-frame">

            <img
              src="./images/chef-profile.png"
              alt="Aruth Iran Hettiarachchi - Professional Pastry Chef"
            />

          </div>

          <div className="hero-image-caption">
            <span className="caption-line"></span>
            <span>PASSION • PRECISION • CREATIVITY</span>
          </div>

          {/* Floating badge */}
          <div className="hero-floating-card">
            <span className="floating-icon">✦</span>
            <div>
              <strong>Crafted with Passion</strong>
              <p>Every detail matters</p>
            </div>
          </div>

          <div className="hero-side-text">
            CREATIVITY IN EVERY CREATION
          </div>

        </div>

      </div>

      {/* Scroll indicator */}
      <a href="#about" className="hero-scroll">
        <span>SCROLL TO DISCOVER</span>
        <span className="scroll-arrow">↓</span>
      </a>

    </section>
  );
}

export default Hero;
