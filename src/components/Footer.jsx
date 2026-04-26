import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-icon">🫀</span>
            <span className="logo-text">BloodConnect</span>
          </div>
          <p className="footer-description">
            The premium network bridging the gap between life-saving donors, emergency requests, and critical funding. Every second matters.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>Platform</h4>
            <Link to="/">Home</Link>
            <Link to="/registry">Donor Registry</Link>
            <Link to="/requests">Emergency Requests</Link>
            <Link to="/donate">Fund a Life</Link>
          </div>
          <div className="footer-column">
            <h4>Support</h4>
            <Link to="/">Help Center</Link>
            <Link to="/">Trust & Safety</Link>
            <Link to="/">Medical Guidelines</Link>
            <Link to="/">Contact Us</Link>
          </div>
          <div className="footer-column">
            <h4>Legal</h4>
            <Link to="/">Privacy Policy</Link>
            <Link to="/">Terms of Service</Link>
            <Link to="/">Donor Agreement</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} BloodConnect. All rights reserved. Built for saving lives.</p>
      </div>
    </footer>
  );
};

export default Footer;
