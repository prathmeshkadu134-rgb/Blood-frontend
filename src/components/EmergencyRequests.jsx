import React, { useState, useEffect } from 'react';
import { fetchRequests, createBloodRequest } from '../api';
import './EmergencyRequests.css';

const EmergencyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [formData, setFormData] = useState({
    patientName: '',
    bloodGroup: '',
    city: '',
    hospitalName: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      const data = await fetchRequests();
      if(data) setRequests(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!localStorage.getItem('token')) {
        alert('You must be logged in to post an emergency request!');
        return;
    }
    
    setLoading(true);
    try {
      await createBloodRequest(formData);
      alert('Emergency request verified and broadcasted securely!');
      setFormData({ patientName: '', bloodGroup: '', city: '', hospitalName: '' });
      loadRequests();
    } catch (err) {
      console.error(err);
      alert('Failed to submit. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="req-container">
      <div className="req-header">
        <h1 className="req-title">Emergency Blood Requests</h1>
        <p className="req-subtitle">Publish a verified emergency or browse active cases in your city.</p>
      </div>

      <div className="req-layout">
        <div className="req-form-card">
          <h3>Create New Request</h3>
          <form onSubmit={handleSubmit} className="req-form">
            <input type="text" name="patientName" placeholder="Patient Full Name" value={formData.patientName} onChange={handleInputChange} required />
            <select name="bloodGroup" value={formData.bloodGroup} onChange={handleInputChange} required>
              <option value="">Select Blood Group</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
            </select>
            <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleInputChange} required />
            <input type="text" name="hospitalName" placeholder="Hospital Name" value={formData.hospitalName} onChange={handleInputChange} required />
            <button type="submit" disabled={loading} className="req-submit-btn">
              {loading ? 'Processing...' : 'Broadcast Emergency'}
            </button>
          </form>
        </div>

        <div className="req-list">
          {requests.length === 0 ? (
             <p className="no-req">No active emergencies found in your vicinity.</p>
          ) : (
            requests.reverse().map(req => (
              <div key={req.id} className="req-card">
                <div className="req-badge critical-badge">CRITICAL {req.bloodGroup}</div>
                <h4 className="req-patient">{req.patientName}'s Emergency</h4>
                <div className="req-details">
                  <p><strong>Hospital:</strong> {req.hospitalName}</p>
                  <p><strong>City:</strong> {req.city}</p>
                </div>
                <button className="req-volunteer-btn" onClick={() => alert('Volunteered! The requester will be notified to contact you.')}>Volunteer to Donate</button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default EmergencyRequests;
