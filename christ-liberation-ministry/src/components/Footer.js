import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Christ Liberation Ministry</h3>
          <p className="footer-tagline">Where faith meets freedom</p>
          <p className="footer-verse">
            "So if the Son sets you free, you will be free indeed." - John 8:36
          </p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/ministries">Ministries</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Service Times</h4>
          <ul className="footer-info">
            <li>Sunday Worship: 10:00 AM</li>
            <li>Wednesday Bible Study: 7:00 PM</li>
            <li>Friday Prayer Meeting: 6:30 PM</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <ul className="footer-info">
            <li>400 Edmonton Street</li>
            <li>Winnipeg, MB R3B 2M2</li>
            <li>Canada</li>
            <li className="footer-contact-item">Phone: (204) 555-0123</li>
            <li className="footer-contact-item">Email: info@christliberation.org</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Christ Liberation Ministry. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
