const API_URL = '/api';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return token ? { 'Authorization': `Bearer ${token}` } : {};
};

export const fetchRequests = async (group, city) => {
    let url = `${API_URL}/requests`;
    const params = new URLSearchParams();
    if (group) params.append('group', group);
    if (city) params.append('city', city);
    
    if (params.toString()) {
        url += `?${params.toString()}`;
    }
    
    const response = await fetch(url, { headers: getAuthHeaders() });
    if (!response.ok) throw new Error('Failed to fetch requests');
    return response.json();
};

export const createBloodRequest = async (requestData) => {
    const response = await fetch(`${API_URL}/requests`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...getAuthHeaders()
        },
        body: JSON.stringify(requestData)
    });
    if (!response.ok) throw new Error('Failed to create blood request');
    return response.json();
};

export const createPaymentOrder = async (amount, currency = 'USD') => {
    const response = await fetch(`${API_URL}/payments/create-order`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...getAuthHeaders()
        },
        body: JSON.stringify({ amount, currency })
    });
    if (!response.ok) throw new Error('Failed to create payment order');
    return response.json();
};

export const loginUser = async (email, password) => {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error || 'Login failed');
    }
    return response.json();
};

export const registerUser = async (fullName, email, password, role = 'USER', adminCode = '') => {
    const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, password, role, adminCode })
    });
    if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error || 'Registration failed');
    }
    return response.text();
};

export const fetchAdminData = async (endpoint) => {
    const response = await fetch(`${API_URL}/admin/${endpoint}`, {
        headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error(`Failed to fetch admin ${endpoint}`);
    return response.json();
};
