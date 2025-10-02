// src/components/JobDetail.jsx

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { APPLICANT_ID } from '../constants'; // <-- IMPORT CONSTANT HERE

// ... (rest of the component remains the same)

function JobDetail() {
  // ... (use APPLICANT_ID instead of the hardcoded 1)
  
  const handleApply = async () => {
    try {
      setMessage('Submitting application...');
      // POST /users/apply/{userId}/{jobId} endpoint
      await api.post(`/users/apply/${APPLICANT_ID}/${jobId}`);
      setMessage('Application submitted successfully! Check your user profile.');
    } catch (err) {
      // ...
    }
  };
  
  return (
    // ...
    <div className="application-section">
      <button onClick={handleApply} disabled={job.status !== 'OPEN'} className="apply-button">
        Apply for this Job
      </button>
      <p className="note">
        *Applying as simulated User ID: **{APPLICANT_ID}**.
      </p>
      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default JobDetail;