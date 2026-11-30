function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="section-heading">
        <p className="subtitle">GET IN TOUCH</p>
        <h2>Let's Connect</h2>
        <p>
          Interested in working together? Feel free to contact me.
        </p>
      </div>

      <div className="contact-details">
        <div className="contact-card">
          <span>✉</span>
          <h3>Email</h3>
          <a href="mailto:chef@example.com">
            chef@example.com
          </a>
        </div>

        <div className="contact-card">
          <span>☎</span>
          <h3>Phone</h3>
          <a href="tel:+94771234567">
            +94 77 123 4567
          </a>
        </div>

        <div className="contact-card">
          <span>◎</span>
          <h3>Instagram</h3>
          <a href="https://instagram.com/" target="_blank" rel="noreferrer">
            View Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;