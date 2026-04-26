import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './HeroSection.css';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation slightly after mount
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`hero-container ${isVisible ? 'fade-up-active' : ''}`}>
      <div className="hero-content">
        <h1 className="hero-title">
          Every Drop Counts. <br/>
          <span className="text-highlight">Save a Life</span> Today.
        </h1>
        <p className="hero-subtitle">
          Secure, verified, and lightning-fast. Join the premium network bridging the gap between life-saving donors, emergency requests, and critical funding. Trust in action.
        </p>
        <div className="hero-actions">
          <Link to="/registry" className="btn-primary">
            Find a Donor
          </Link>
          <Link to="/donate" className="btn-secondary">
            Fund a Life
          </Link>
        </div>
        
        <div className="hero-stats">
          <div className="stat-item">
            <h3>10k+</h3>
            <p>Verified Donors</p>
          </div>
          <div className="stat-item">
            <h3>5min</h3>
            <p>Avg Match Time</p>
          </div>
          <div className="stat-item">
            <h3>$2M+</h3>
            <p>Funds Raised</p>
          </div>
        </div>
      </div>
      
      <div className="hero-image-wrapper">
        <div className="glass-panel">
          <img 
            src="https://images.pexels.com/photos/1164506/pexels-photo-1164506.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
            alt="Medical network connectivity" 
            className="hero-image"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
