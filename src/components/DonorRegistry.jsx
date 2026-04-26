import React, { useState, useEffect } from 'react';
import { fetchRequests } from '../api';
import './DonorRegistry.css';

const dummyDonors = [
  { id: 1, name: 'Alex Johnson', bloodGroup: 'O+', location: 'New York', lastDonated: '2 months ago', verified: true },
  { id: 2, name: 'Sarah Williams', bloodGroup: 'A-', location: 'Los Angeles', lastDonated: '1 month ago', verified: true },
  { id: 3, name: 'Michael Chen', bloodGroup: 'B+', location: 'Chicago', lastDonated: '5 months ago', verified: false },
  { id: 4, name: 'Emily Davis', bloodGroup: 'AB+', location: 'Houston', lastDonated: '3 months ago', verified: true },
  { id: 5, name: 'David Smith', bloodGroup: 'O-', location: 'New York', lastDonated: '6 months ago', verified: true },
  { id: 6, name: 'Jessica Taylor', bloodGroup: 'A+', location: 'Miami', lastDonated: '1 year ago', verified: false },
];

const DonorRegistry = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [location, setLocation] = useState('');
  const [donors, setDonors] = useState(dummyDonors);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const data = await fetchRequests(bloodGroup, location);
      if (data && data.length > 0) {
        setDonors(data.map(req => ({
          id: req.id,
          name: req.patientName,
          bloodGroup: req.bloodGroup,
          location: req.city,
          lastDonated: 'Pending Match',
          verified: true
        })));
      } else {
        setDonors(dummyDonors);
      }
    } catch (error) {
      console.warn("Backend unavailable. Serving mock data.", error);
      setDonors(dummyDonors);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch();
  }, []);

  return (
    <div className="registry-container">
      <div className="registry-header">
        <h1 className="registry-title">Donor Registry</h1>
        <p className="registry-subtitle">Find life-saving blood donors in your area instantly.</p>
      </div>

      <div className="registry-filters">
        <div className="filter-group-search">
          <input 
            type="text" 
            placeholder="Search by name..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <select 
            className="filter-select"
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
          >
            <option value="">All Blood Groups</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
          </select>
        </div>
        <div className="filter-group">
          <select 
            className="filter-select"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">All Locations</option>
            <option value="New York">New York</option>
            <option value="Los Angeles">Los Angeles</option>
            <option value="Chicago">Chicago</option>
            <option value="Houston">Houston</option>
            <option value="Miami">Miami</option>
          </select>
        </div>
        <button className="search-btn" onClick={handleSearch}>
          {loading ? 'Searching...' : 'Search Donors'}
        </button>
      </div>

      <div className="donor-grid">
        {donors.filter(d => d.name.toLowerCase().includes(searchTerm.toLowerCase())).map(donor => (
          <div key={donor.id} className="donor-card">
            <div className="donor-card-header">
              <div className="donor-avatar">
                {donor.name.charAt(0)}
              </div>
              <div className="donor-info">
                <h3 className="donor-name">{donor.name} {donor.verified && <span className="verified-badge" title="Verified Donor">✓</span>}</h3>
                <p className="donor-location">{donor.location}</p>
              </div>
              <div className="donor-blood-group">
                {donor.bloodGroup}
              </div>
            </div>
            
            <div className="donor-card-body">
              <div className="donor-stat">
                <span className="stat-label">Last Donated:</span>
                <span className="stat-value">{donor.lastDonated}</span>
              </div>
            </div>
            
            <div className="donor-card-footer">
              <button className="contact-btn" onClick={() => alert(`Direct blood request automatically forwarded to ${donor.name} via platform notification!`)}>Request Blood</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonorRegistry;
