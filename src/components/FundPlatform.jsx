import React, { useState } from 'react';
import { createPaymentOrder } from '../api';
import './FundPlatform.css';

const FundPlatform = () => {
  const [amount, setAmount] = useState('');
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!amount || isNaN(amount) || amount <= 0) return alert("Please enter a valid amount");
    setLoading(true);
    try {
      const order = await createPaymentOrder(parseFloat(amount), 'INR');
      
      const options = {
        key: "rzp_test_ShKyI940XCw6XU", 
        amount: order.amount * 100, 
        currency: order.currency,
        name: "BloodConnect Team",
        description: "Emergency Surgery Fund",
        order_id: order.orderId,
        handler: function (response){
            alert("Payment successful! Secured Payment ID: " + response.razorpay_payment_id);
        },
        theme: {
            color: "#dc143c"
        }
      };
      
      if (window.Razorpay) {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        alert("Razorpay SDK not loaded.");
      }

    } catch (err) {
      console.error(err);
      alert("Failed to initiate gateway securely. Backend might be unavailable.");
    } finally {
      setLoading(false);
    }
  };

  const handlePresetClick = (val) => {
    setAmount(val);
    setSelectedPreset(val);
  };

  const handleAmountChange = (e) => {
    setAmount(e.target.value);
    setSelectedPreset(null);
  };

  return (
    <div className="fund-container">
      <div className="fund-header">
        <h1 className="fund-title">Emergency Fund Platform</h1>
        <p className="fund-subtitle">100% of your donation goes directly to critical medical cases.</p>
      </div>

      <div className="fund-card">
        {/* Left Side: Emergency Case Details */}
        <div className="case-details">
          <div className="case-badge">CRITICAL PRIORITY</div>
          <h2 className="case-title">Baby Sarah's Heart Surgery</h2>
          
          <div className="case-image-wrapper">
            <img 
              src="https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=800" 
              alt="Surgery room" 
              className="case-image" 
            />
          </div>
          
          <p className="case-description">
            Sarah is a 6-month-old diagnosed with a severe congenital heart defect. She requires immediate open-heart surgery. Her family has exhausted all resources and is seeking emergency funding to save her life.
          </p>
          
          <div className="fund-progress">
            <div className="progress-stats">
              <span className="raised-amount">₹18,500 <span className="stat-label">raised</span></span>
              <span className="goal-amount">of ₹25,000</span>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: '74%' }}></div>
            </div>
            <p className="days-left">3 Days Left</p>
          </div>
        </div>

        {/* Right Side: Donation Form */}
        <div className="donation-form">
          <h3 className="form-title">Make a Secure Donation</h3>
          <p className="form-subtitle">Choose an amount to support Sarah's surgery.</p>
          
          <div className="preset-amounts">
            {[500, 1000, 2500, 5000].map((val) => (
              <button 
                key={val}
                className={`preset-btn ${selectedPreset === val ? 'active' : ''}`}
                onClick={() => handlePresetClick(val)}
              >
                ₹{val}
              </button>
            ))}
          </div>
          
          <div className="custom-amount-wrapper">
            <span className="currency-symbol">₹</span>
            <input 
              type="number" 
              className="custom-amount-input" 
              placeholder="Custom Amount"
              value={amount}
              onChange={handleAmountChange}
            />
          </div>
          
          <div className="donor-details">
            <input type="text" className="form-input" placeholder="Full Name (Optional)" />
            <input type="email" className="form-input" placeholder="Email Address" />
          </div>
          
          <div className="security-notice">
            <span className="lock-icon">🔒</span>
            <p>Secure, SSL encrypted payment. We do not store your card details.</p>
          </div>
          
          <button className="payment-btn" onClick={handlePayment} disabled={loading}>
            {loading ? 'Initiating Secure Gateway...' : 'Proceed to Secure Payment'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FundPlatform;
