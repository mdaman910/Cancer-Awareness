import React, { useState } from "react";
import "./Contact.css";
import Footer from "./Footer";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaCheckCircle,
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      console.log("Form Data:", formData);
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setLoading(false);
      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <>
      <div className="contact-wrapper-outer">
        {/* HEADER */}
        <div className="contact-heading">
          <h1>
            Get in <span>Touch</span>
          </h1>
          <p>
            We’re here to support individuals, families, and communities
            affected by cancer. Reach out for guidance, help, emotional support,
            or resources related to cancer awareness. Our team responds within{" "}
            <strong>24 hours.</strong>
          </p>
        </div>

        {/* MAIN CONTAINER */}
        <div className="contact-container">
          {/* LEFT INFO PANEL */}
          <div className="contact-info">
            <h2>Contact Information</h2>
            <p className="info-subtitle">
              Reach out through any of our support channels
            </p>

            <div className="contact-item">
              <div className="contact-icon">
                <FaPhone />
              </div>
              <div className="contact-details">
                <h4>Support Helpline</h4>
                <p>
                  <a href="tel:+919876543210">+91 98765 43210</a>
                </p>
                <p className="small-text">Mon-Sun: 8 AM - 10 PM</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <FaEnvelope />
              </div>
              <div className="contact-details">
                <h4>Email Support</h4>
                <p>
                  <a href="mailto:support@cancerawareness.org">
                    support@cancerawareness.org
                  </a>
                </p>
                <p className="small-text">Response within 24 hours</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>
              <div className="contact-details">
                <h4>Location</h4>
                <p>
                  Mumbai, Maharashtra
                  <br />
                  India
                </p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <FaClock />
              </div>
              <div className="contact-details">
                <h4>Awareness Center Hours</h4>
                <p>
                  Mon - Sat: 9:00 AM - 7:00 PM
                  <br />
                  Sun: 10:00 AM - 5:00 PM
                </p>
              </div>
            </div>

            <div className="social-links">
              <h4>Join Our Community</h4>
              <div className="social-icons">
                <a href="#" className="social-icon">
                  f
                </a>
                <a href="#" className="social-icon">
                  📷
                </a>
                <a href="#" className="social-icon">
                  𝕏
                </a>
                <a href="#" className="social-icon">
                  in
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT FORM PANEL */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Send us a Message</h2>
            <p className="form-subtitle">
              We’re here for you. Share your concerns or queries with us.
            </p>

            {submitted && (
              <div className="success-message">
                <FaCheckCircle /> Message sent successfully! Our support team
                will contact you soon.
              </div>
            )}

            <div className="input-group">
              <label>Your Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Subject *</label>
              <input
                type="text"
                name="subject"
                placeholder="Write your subject..."
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Message *</label>
              <textarea
                name="message"
                rows="6"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message →"}
            </button>

            <p className="form-note">
              ✓ Your information is safe and never shared.
            </p>
          </form>
        </div>

        {/* FAQ SECTION */}
        <div className="faq-section">
          <h2 className="text-center">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>What is Cancer Awareness?</h4>
              <p>
                Cancer Awareness helps educate people about prevention, early
                detection, and treatment options.
              </p>
            </div>

            <div className="faq-item">
              <h4>How can I get support?</h4>
              <p>
                You can contact our helpline or email us for emotional,
                informational, or medical guidance.
              </p>
            </div>

            <div className="faq-item">
              <h4>Is the support free?</h4>
              <p>Yes, all awareness and support services provided are free.</p>
            </div>

            <div className="faq-item">
              <h4>How do I volunteer?</h4>
              <p>
                Contact us through the form or email to join as a volunteer in
                our awareness campaigns.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* <Footer /> */}
    </>
  );
}

export default Contact;
