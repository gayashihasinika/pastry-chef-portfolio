
function About() {
  return (
    <section className="about-section section" id="about">
      <div className="about-container">

        {/* LEFT SIDE - IMAGE */}
        <div className="about-visual">
          <div className="about-image-frame">
            <img
              src="./images/chef-profile.png"
              alt="Aruth Iran Hettiarachchi - Professional Pastry Chef"
            />
          </div>

          <div className="about-experience-card">
            <span className="experience-years">07</span>
            <div>
              <h3>Professional</h3>
              <p>Kitchen Experiences</p>
            </div>
          </div>

          <span className="about-image-caption">
            PASSION · PRECISION · CREATIVITY
          </span>
        </div>

        {/* RIGHT SIDE - CONTENT */}
        <div className="about-content">

          <div className="about-label">
            <span className="about-label-line"></span>
            <p>GET TO KNOW ME</p>
          </div>

          <h2 className="about-title">
            Creating Sweet
            <span> Moments Through</span>
            <span className="about-title-highlight">
              Passion & Creativity.
            </span>
          </h2>

          <p className="about-intro">
            I am <strong>Aruth Iran Hettiarachchi</strong>,
            a passionate and dedicated Pastry Chef with
            professional experience in international
            hospitality environments.
          </p>

          <p className="about-description">
            Throughout my career, I have gained experience
            in preparing a variety of pastries, cakes and
            desserts while maintaining high standards of
            quality, presentation and food safety.
          </p>

          <p className="about-description">
            I believe that every creation requires creativity,
            attention to detail and dedication. I enjoy
            working as part of a team, learning new techniques
            and continuously improving my culinary skills.
          </p>

          {/* HIGHLIGHTS */}
          <div className="about-highlights">

            <div className="about-highlight">
              <span className="highlight-icon">✦</span>
              <div>
                <h3>Professional Experience</h3>
                <p>Hotels & Restaurants</p>
              </div>
            </div>

            <div className="about-highlight">
              <span className="highlight-icon">✦</span>
              <div>
                <h3>Area of Expertise</h3>
                <p>Pastry & Dessert Preparation</p>
              </div>
            </div>

          </div>

          {/* SPECIALITIES */}
          <div className="about-specialities">
            <span>Pastry Making</span>
            <span>Dessert Preparation</span>
            <span>Food Presentation</span>
            <span>Kitchen Operations</span>
          </div>

          {/* CV BUTTON */}
          <a
            href="./Aruth_Iran_Hettiarachchi_CV.pdf"
            download="Aruth_Iran_Hettiarachchi_CV.pdf"
            className="about-cv-button"
          >
            <span>Download My CV</span>
            <span className="cv-arrow">↗</span>
          </a>

        </div>
      </div>
    </section>
  );
}

export default About;
