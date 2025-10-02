import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

function VendorJobForm() {
    const navigate = useNavigate();
    
    // 1. STATE for Vendor ID Resolution
    const [vendorEmail, setVendorEmail] = useState('');
    const [resolvedVendorId, setResolvedVendorId] = useState(null); 

    // 2. STATE for Job Payload
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('OPEN');
    
    // 3. STATE for Messaging
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleEmailLookup = async () => {
        setError('');
        setMessage('');
        setResolvedVendorId(null);

        if (!vendorEmail) {
            setError("Please enter the Vendor's Email.");
            return;
        }
        
        try {
            // STEP 1: Call the new backend endpoint to get the ID by email
            // Endpoint: GET /vendors/byEmail?email=...
            const response = await api.get(`/vendors/byEmail?email=${vendorEmail}`);
            
            const vendorId = response.data; // Response contains the Long ID
            setResolvedVendorId(vendorId);
            setMessage(`Vendor found! ID: ${vendorId}. You can now create a job.`);
            
        } catch (err) {
            console.error("Lookup Error:", err.response || err);
            // Handle 404 (Not Found) or 403 (Forbidden) if user exists but isn't a VENDOR
            setError(`Vendor lookup failed: User not found or is not registered as a VENDOR.`);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        if (!resolvedVendorId) {
            setError("Error: Please find the Vendor's ID first.");
            return;
        }

        const jobPayload = {
            title,
            description,
            status,
            // The backend requires the vendor object with userId
            vendor: {
                userId: resolvedVendorId 
            }
        };

        try {
            // STEP 2: Submit the job using the resolved ID
            // Endpoint: POST /vendors/{vendorId}/jobs
            const response = await api.post(`/vendors/${resolvedVendorId}/jobs`, jobPayload);
            
            setMessage(`Job "${response.data.title}" (ID: ${response.data.jobId}) added successfully! Redirecting...`);
            setTitle('');
            setDescription('');
            
            setTimeout(() => navigate('/jobs'), 2000);

        } catch (err) {
            console.error("Submit Error:", err.response || err);
            setError(`Job creation failed: ${err.response?.data?.message || err.response?.data || 'Check if the backend is running and the Vendor ID is valid.'}`);
        }
    };

    return (
        <div className="container form-container">
            <h2>Add New Job</h2>
            
            {/* Vendor Lookup Section */}
            <div className="vendor-lookup-group">
                <div className="form-group">
                    <label htmlFor="vendorEmail">Vendor Email:</label>
                    <input
                        type="email"
                        id="vendorEmail"
                        value={vendorEmail}
                        onChange={(e) => setVendorEmail(e.target.value)}
                        placeholder="Enter vendor's email"
                        required
                    />
                </div>
                <button 
                    type="button" 
                    onClick={handleEmailLookup} 
                    className="submit-button lookup-button"
                >
                    Find Vendor ID
                </button>
            </div>

            {resolvedVendorId && 
                <p className="resolved-id-display success-message">
                    ✅ Vendor ID Resolved: **{resolvedVendorId}**. Fill in job details below.
                </p>
            }
            
            <form onSubmit={handleSubmit}>
                {/* Job details are disabled until a vendor ID is resolved */}
                <fieldset disabled={!resolvedVendorId}>
                    <legend style={{color: '#fff'}}>Job Details</legend>
                    <div className="form-group">
                        <label htmlFor="title">Job Title:</label>
                        <input
                            type="text"
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="description">Description:</label>
                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="status">Status:</label>
                        <select
                            id="status"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="OPEN">OPEN</option>
                            <option value="IN_PROGRESS">IN_PROGRESS</option>
                            <option value="CLOSED">CLOSED</option>
                        </select>
                    </div>

                    <button type="submit" className="submit-button">Create Job</button>
                </fieldset>
            </form>
            
            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}
        </div>
    );
}

export default VendorJobForm;