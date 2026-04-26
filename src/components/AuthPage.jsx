import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../api';
import './AuthPage.css';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '', role: 'USER', adminCode: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const data = await loginUser(formData.email, formData.password);
        localStorage.setItem('token', data.token);
        localStorage.setItem('email', data.email);
        localStorage.setItem('role', data.role);
        alert('Login Successful!');
        window.dispatchEvent(new Event('auth-change'));
        navigate('/');
      } else {
        await registerUser(formData.fullName, formData.email, formData.password, formData.role, formData.adminCode);
        alert('Registration Successful! You can now log in.');
        setIsLogin(true); // switch to login form
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">{isLogin ? 'Welcome Back' : 'Join BloodConnect'}</h2>
        <p className="auth-subtitle">
          {isLogin ? 'Log in to securely manage your portal.' : 'Register to start saving lives today.'}
        </p>

        {error && <div className="auth-error">{error}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <div className="form-group role-selector">
                <label>Account Type</label>
                <div className="radio-group">
                  <label><input type="radio" name="role" value="USER" checked={formData.role === 'USER'} onChange={handleInputChange} /> Standard User</label>
                  <label><input type="radio" name="role" value="ADMIN" checked={formData.role === 'ADMIN'} onChange={handleInputChange} /> Admin</label>
                </div>
              </div>

              {formData.role === 'ADMIN' && (
                <div className="form-group">
                  <label>Admin Secret Code</label>
                  <input type="password" name="adminCode" value={formData.adminCode} onChange={handleInputChange} required />
                </div>
              )}

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </>
          )}
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Processing...' : isLogin ? 'Secure Login' : 'Create Account'}
          </button>
        </form>

        <div className="auth-toggle">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span className="toggle-link" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Register Here' : 'Log In'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
