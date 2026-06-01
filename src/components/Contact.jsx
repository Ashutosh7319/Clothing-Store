import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [popup, setPopup] = useState({
    show: false,
    name: '',
    id: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check basic details
    if (!formData.name || !formData.email || !formData.message) return;

    // Generate random transaction ID
    const randomID = 'VL-' + Math.floor(1000 + Math.random() * 9000);

    // Open success feedback popup
    setPopup({
      show: true,
      name: formData.name,
      id: randomID,
    });

    // Reset inputs
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  const closePopup = () => {
    setPopup({
      show: false,
      name: '',
      id: '',
    });
  };

  return (
    <section className="contact" id="contact">
      {/* Left panel: Info & socials */}
      <div className="contact-info">
        <span>Contact Us</span>
        <h2>Let's Build Something Bold</h2>
        <p style={{ marginTop: '1rem', marginBottom: '2rem' }}>
          Crafted for confidence. Designed for presence.
        </p>

        <div className="contact-details">
          <p>Email: hello@veloura.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Kolkata, India</p>
        </div>

        <div className="social-links">
          <a href="#" aria-label="Instagram">
            <i className="ri-instagram-line"></i>
          </a>
          <a href="#" aria-label="Facebook">
            <i className="ri-facebook-line"></i>
          </a>
          <a href="#" aria-label="LinkedIn">
            <i className="ri-linkedin-line"></i>
          </a>
        </div>
      </div>

      {/* Right panel: Validated React contact form */}
      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleInputChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleInputChange}
          required
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleInputChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={formData.message}
          onChange={handleInputChange}
          required
        ></textarea>

        <button type="submit">Send Message</button>
      </form>

      {/* Dynamic Success Dialog Box Overlay */}
      <div className={`message-popup ${popup.show ? 'show' : ''}`} onClick={(e) => {
        if (e.target.classList.contains('message-popup')) closePopup();
      }}>
        <div className="popup-box">
          <i className="ri-checkbox-circle-line" style={{ display: 'block', margin: '0 auto 1rem' }}></i>
          <h3>Message Sent</h3>
          <p className="popup-text">
            Thank you, {popup.name}. We'll get back to you shortly.
          </p>
          <p className="message-id">ID: {popup.id}</p>
          <button className="close-popup" onClick={closePopup}>
            Close
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
