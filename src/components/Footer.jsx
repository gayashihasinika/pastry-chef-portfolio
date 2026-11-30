function Footer() {
  return (
    <footer className="footer">

      <h3>ARUTH IRAN HETTIARACHCHI</h3>

      <p>
        Professional Pastry Chef | Crafting Beautiful
        Desserts with Passion.
      </p>

      <div className="footer-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#gallery">Gallery</a>
        <a href="#contact">Contact</a>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} Aruth Iran Hettiarachchi.
        All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;