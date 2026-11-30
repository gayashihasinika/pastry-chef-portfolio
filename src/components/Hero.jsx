function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="subtitle">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Crafting Beautiful
          <span> Desserts </span>
          with Passion
        </h1>

        <p className="hero-description">
          Creating delightful pastries, elegant desserts
          and unforgettable culinary experiences.
        </p>

        <div className="hero-buttons">
          <a href="#gallery" className="btn primary-btn">
            Explore My Work
          </a>

          <a href="#contact" className="btn outline-btn">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000"
          alt="Beautiful decorated pastry cake"
        />
      </div>
    </section>
  );
}

export default Hero;