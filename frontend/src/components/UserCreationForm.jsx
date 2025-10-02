// src/components/UserCreationForm.jsx

import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

function UserCreationForm() {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('USER'); // Default to regular user
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        const userPayload = {
            username,
            email,
            password,
            // Role object must be set by the backend service. We just need the payload.
            // The service (UserServiceImpl or VendorServiceImpl) will look up the default role.
        };

        let endpoint = '';
        if (role === 'USER') {
            // POST /users endpoint for standard user creation
            endpoint = '/users'; 
        } else if (role === 'VENDOR') {
            // POST /vendors endpoint for vendor creation
            endpoint = '/vendors';
        }

        try {
            const response = await api.post(endpoint, userPayload);
            
            setMessage(`Successfully created ${role}: ${response.data.username} (ID: ${response.data.userId})`);
            setUsername('');
            setEmail('');
            setPassword('');
            
            setTimeout(() => navigate('/jobs'), 2000);

        } catch (err) {
            console.error("User Creation Error:", err.response || err);
            // Handle errors like "Email exists" from the backend
            const errorMessage = err.response?.data?.message || err.response?.data || 'Server error. Email might already exist.';
            setError(`Creation failed: ${errorMessage}`);
        }
    };

    return (
        <div className="container form-container">
            <h2>Register New Account</h2>
            
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="role">Account Type:</label>
                    <select
                        id="role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        required
                    >
                        <option value="USER">User (Applicant)</option>
                        <option value="VENDOR">Vendor (Job Poster)</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                
                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" className="submit-button">Register {role}</button>
            </form>
            
            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}
            
            <p className="note mt-3">
                Note: Creating a User or Vendor here persists them in the database for future logins or lookups.
            </p>
        </div>
    );
}

export default UserCreationForm;