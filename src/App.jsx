import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import DonorRegistry from './components/DonorRegistry';
import FundPlatform from './components/FundPlatform';
import Footer from './components/Footer';
import AuthPage from './components/AuthPage';
import EmergencyRequests from './components/EmergencyRequests';
import AdminPanel from './components/AdminPanel';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/registry" element={<DonorRegistry />} />
            <Route path="/requests" element={<EmergencyRequests />} />
            <Route path="/donate" element={<FundPlatform />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
