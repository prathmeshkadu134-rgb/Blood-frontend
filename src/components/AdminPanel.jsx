import React, { useState, useEffect } from 'react';
import { fetchAdminData } from '../api';
import './AdminPanel.css';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('transactions');
  const [transactions, setTransactions] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'transactions') {
        const data = await fetchAdminData('transactions');
        setTransactions(data);
      } else {
        const data = await fetchAdminData('requests');
        setRequests(data);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to load admin data. ensure you have admin rights.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1 className="admin-title">System Admin Console</h1>
        <p className="admin-subtitle">Secure overview of all platform ledgers and critical activities.</p>
      </div>

      <div className="admin-tabs">
        <button 
          className={`admin-tab ${activeTab === 'transactions' ? 'active' : ''}`}
          onClick={() => setActiveTab('transactions')}
        >
          Financial Ledger
        </button>
        <button 
          className={`admin-tab ${activeTab === 'requests' ? 'active' : ''}`}
          onClick={() => setActiveTab('requests')}
        >
          Emergency Blood Requests
        </button>
      </div>

      <div className="admin-content">
        {loading ? (
          <div className="admin-loading">Loading secure data...</div>
        ) : activeTab === 'transactions' ? (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Txn ID</th>
                  <th>Order ID</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.length === 0 ? (
                  <tr><td colSpan="4" className="empty-row">No transactions found</td></tr>
                ) : (
                  transactions.reverse().map(txn => (
                    <tr key={txn.id}>
                      <td>{txn.paymentId || 'N/A'}</td>
                      <td>{txn.orderId}</td>
                      <td className="amount-cell">₹{txn.amount}</td>
                      <td>
                        <span className={`status-badge ${txn.status === 'SUCCESS' ? 'success' : 'pending'}`}>
                          {txn.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Patient Name</th>
                  <th>Blood Group</th>
                  <th>Hospital</th>
                  <th>City</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {requests.length === 0 ? (
                  <tr><td colSpan="5" className="empty-row">No emergency requests found</td></tr>
                ) : (
                  requests.reverse().map(req => (
                    <tr key={req.id}>
                      <td>{req.patientName}</td>
                      <td className="blood-cell">{req.bloodGroup}</td>
                      <td>{req.hospitalName}</td>
                      <td>{req.city}</td>
                      <td>
                        <span className={`status-badge ${req.status === 'ACTIVE' ? 'pending' : 'success'}`}>
                          {req.status || 'ACTIVE'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
