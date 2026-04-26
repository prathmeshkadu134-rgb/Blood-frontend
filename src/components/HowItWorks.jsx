import React from 'react';
import './HowItWorks.css';

const HowItWorks = () => {
  return (
    <section className="how-section">
      <div className="how-container">
        <div className="how-header">
          <h2 className="how-title">Lightning-Fast Protocol</h2>
          <p className="how-subtitle">Our secure platform connects emergencies to lifesavers in three simple steps.</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">01</div>
            <div className="step-icon">🚨</div>
            <h3 className="step-title">Emergency Request</h3>
            <p className="step-desc">Hospitals or patients submit an urgent request for blood or funding with verified medical documentation.</p>
          </div>
          
          <div className="step-connector"></div>

          <div className="step-card">
            <div className="step-number">02</div>
            <div className="step-icon">⚡</div>
            <h3 className="step-title">Smart Match</h3>
            <p className="step-desc">Our intelligent algorithm instantly notifies eligible nearby donors and opens a secure funding vault.</p>
          </div>

          <div className="step-connector"></div>

          <div className="step-card">
            <div className="step-number">03</div>
            <div className="step-icon">❤️</div>
            <h3 className="step-title">Save a Life</h3>
            <p className="step-desc">Donors respond immediately, and 100% of the funds are transferred directly for the designated medical procedure.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
