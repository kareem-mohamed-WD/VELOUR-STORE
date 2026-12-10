function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-container">
        <div className="footer-brand">
          <h2 className="footer-logo">
            VELOUR <span>STORE</span>
          </h2>

          <p className="footer-description">
            Discover fashion that matches your personality. Quality, style, and
            simplicity in one place.
          </p>
          <div className="footer-social">
            <a
              href="https://www.tiktok.com/@velour.store7?_r=1&_t=ZS-9C6AK1W6FKz"
              className="social-icon tiktok"
              aria-label="TikTok"
            >
              <i className="fa-brands fa-tiktok"></i>
            </a>

            <a
              href="https://www.instagram.com/platypus.7825338?evlk=ZG04amgwZ2psc2E1"
              className="social-icon instagram"
              aria-label="Instagram"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>

            <a href="#" className="social-icon facebook" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h3 className="footer-heading">Quick Links</h3>

          <div className="footer-links">
            <a href="#" className="footer-link">
              Home
            </a>
            <a href="#products" className="footer-link">
              Products
            </a>
            <a href="#about" className="footer-link">
              About Us
            </a>
            <a href="#contact" className="footer-link">
              Contact
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h3 className="footer-heading">Customer Service</h3>

          <div className="footer-links">
            <a href="#contact" className="footer-link">
              Contact Us
            </a>
            <a href="#contact" className="footer-link">
              Shipping Information
            </a>
            <a href="#contact" className="footer-link">
              Returns &amp; Refunds
            </a>
            <a href="#contact" className="footer-link">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 VELOUR STORE. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
