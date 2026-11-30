function Contact() {
  return (
    <section className="contact section" id="contact">

      <div className="section-heading">
        <p className="subtitle">GET IN TOUCH</p>

        <h2>Let's Connect</h2>

        <p>
          I am always open to new opportunities,
          professional connections and exciting
          culinary experiences.
        </p>
      </div>

      <div className="contact-details">

        <div className="contact-card">
          <span>✉</span>
          <h3>Email</h3>

          <a href="mailto:aruthiranhettiarachchi@gmail.com">
            aruthiranhettiarachchi@gmail.com
          </a>
        </div>

        <div className="contact-card">
          <span>☎</span>
          <h3>UAE Phone</h3>

          <a href="tel:+971582231450">
            +971 58 223 1450
          </a>
        </div>

        <div className="contact-card">
          <span>☎</span>
          <h3>Sri Lanka Phone</h3>

          <a href="tel:+94742284594">
            +94 74 228 4594
          </a>
        </div>

        <div className="contact-card">
          <span>in</span>
          <h3>LinkedIn</h3>

          <a
            href="https://www.linkedin.com/in/aruth%02hettiarachchi-869b79229/"
            target="_blank"
            rel="noopener noreferrer"
          >
            View LinkedIn Profile
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;