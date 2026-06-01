import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      {/* Founder Image Showcase */}
      <div className="founder-image">
        <img src="images/priyanshu.jpeg" alt="Priyanshu Saha" />
      </div>

      {/* Brand Logo Link */}
      <a href="#" className="footer-logo">
        Veloura.
      </a>

      {/* Signature & Startup Links */}
      <p className="footer-text">
        Designed by{' '}
        <a
          href="https://priyanshu-potfolio.netlify.app/"
          className="footer-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Priyanshu Saha
        </a>{' '}
        — Founder of{' '}
        <a
          href="https://designdotin.netlify.app/"
          className="footer-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Design.In
        </a>
      </p>

      {/* Custom micro-animated Social Panels */}
      <div className="footer-socials">
        <a
          href="https://www.instagram.com/pri_yanshu3859?igsh=M3ViNHB6Z2VxcnU1"
          className="social-card"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="ri-instagram-line"></i>
          <span>Instagram</span>
        </a>

        <a
          href="https://www.linkedin.com/in/priyanshu-saha-11847a253?utm_source=share_via&utm_content=profile&utm_medium=member_android"
          className="social-card"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="ri-linkedin-line"></i>
          <span>LinkedIn</span>
        </a>

        <a
          href="https://github.com/Ashutosh7319"
          className="social-card"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="ri-github-line"></i>
          <span>GitHub</span>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
