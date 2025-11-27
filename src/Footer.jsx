import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-section">
      {/* Top Divider */}
      <div className="footer-top-glow"></div>

      <div className="container footer-container">
        {/* Column 1 */}
        <div className="footer-col">
          <h3 className="footer-logo">
            <span>Cancer</span> Awareness
          </h3>
          <p className="footer-text">
            Spreading hope, awareness, and support for individuals and families
            affected by cancer.
          </p>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/support">Support</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
            <li>
              <a href="/donate">Donate</a>
            </li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h4 className="footer-heading">Get in Touch</h4>
          <p className="footer-text">📞 +91 98765 43210</p>
          <p className="footer-text">📧 support@cancerawareness.org</p>

          <div className="footer-socials">
            <a href="#">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} Cancer Awareness • Built with ❤️ Md Aman
      </div>
    </footer>
  );
}
