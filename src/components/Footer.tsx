import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-grid">
          <div className="footer-section">
            <h3>Contact Information</h3>
            <p>📍 Address: 49/92 site 4 sahibabad industrial area, Ghaziabad, Uttar Pradesh - 201010</p>
            <p>📞 Phone: +91 93542 03707</p>
            <p>✉️ Email: contactus@franco.co.in</p>
            <p>🌐 Website: www.franco.co.in</p>
          </div>
          <div className="footer-section">
            <h3>Products</h3>
            <a href="/products">Tile Adhesives</a>
            <a href="/products">Grouts</a>
            <a href="/products">Cleaners</a>
            <a href="/products">Waterproofing</a>
            <a href="/products">Wall Putty</a>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/color-shades">Color Shades</a>
            <a href="/products">All Products</a>
            <a href="/contact">Contact Us</a>
          </div>
          <div className="footer-section">
            <h3>Certifications</h3>
            <p>✓ ISO Certified</p>
            <p>✓ ISI Standards</p>
            <p>✓ CPWD Approved</p>
            <p>✓ PWD Approved</p>
            <p>✓ Government Departments</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Franco. All rights reserved. | Quality Building Solutions</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
