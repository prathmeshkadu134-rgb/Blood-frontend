import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const checkAuth = () => {
    setIsAuthenticated(!!localStorage.getItem('token'));
  };

  useEffect(() => {
    checkAuth();
    window.addEventListener('auth-change', checkAuth);
    return () => window.removeEventListener('auth-change', checkAuth);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    setIsAuthenticated(false);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🫀</span>
          <span className="logo-text">BloodConnect</span>
        </Link>
        <div className="navbar-links">
          <Link to="/" className={location.pathname === '/' ? 'active-link' : ''}>Home</Link>
          <Link to="/registry" className={location.pathname === '/registry' ? 'active-link' : ''}>Registry</Link>
          <Link to="/donate" className={location.pathname === '/donate' ? 'active-link' : ''}>Donate Fund</Link>
        </div>
        <div className="navbar-actions">
          {isAuthenticated ? (
             <>
               {localStorage.getItem('role') && localStorage.getItem('role').includes('ADMIN') && (
                  <Link to="/admin" className="emergency-btn admin-btn" style={{backgroundColor: 'transparent', border: '1px solid rgb(212, 175, 55)', color: 'rgb(212, 175, 55)', animation: 'none', boxShadow: 'none'}}>Admin</Link>
               )}
               <button onClick={handleLogout} className="emergency-btn logout-btn" style={{backgroundColor: 'transparent', border: '1px solid rgb(240, 240, 240)', color: 'rgb(240, 240, 240)', animation: 'none', boxShadow: 'none'}}>Logout</button>
             </>
          ) : (
             <Link to="/auth" className="emergency-btn login-btn" style={{backgroundColor: 'transparent', border: '1px solid rgb(240, 240, 240)', animation: 'none', boxShadow: 'none'}}>Login</Link>
          )}
          <Link to="/requests" className="emergency-btn">
            Emergency Request
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
