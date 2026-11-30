function About() {
  return (
    <section className="about section" id="about">
      <div className="about-image">
        <img
          src="/images/chef.jpg"
          alt="Professional pastry chef"
        />
      </div>

      <div className="about-content">
        <p className="subtitle">ABOUT ME</p>

        <h2>
          Passion for Pastry,
          <span> Art in Every Creation</span>
        </h2>

        <p>
          I am a passionate pastry chef with professional
          experience in hotel and restaurant kitchens.
          I enjoy creating beautiful desserts, delicious
          pastries and high-quality bakery products.
        </p>

        <p>
          My passion for pastry drives me to learn new
          techniques, maintain high standards and create
          memorable experiences through every dessert.
        </p>

        <div className="about-details">
          <div>
            <h3>Experience</h3>
            <p>Professional Kitchen Experience</p>
          </div>

          <div>
            <h3>Speciality</h3>
            <p>Pastry & Dessert Creation</p>
          </div>
        </div>

        <a
          href="/chef-cv.pdf"
          download
          className="btn primary-btn"
        >
          Download My CV
        </a>
      </div>
    </section>
  );
}

export default About;