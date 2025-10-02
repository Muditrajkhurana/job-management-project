// src/App.jsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import JobList from './components/JobList';
import JobDetail from './components/JobDetail';
import VendorJobForm from './components/VendorJobForm';
import UserCreationForm from './components/UserCreationForm'; // <-- NEW IMPORT
import './App.css'; 

function App() {
  return (
    <Router>
      <header>
        <nav>
          <h1>Job Portal</h1>
          <div className="nav-links">
            <Link to="/jobs">View All Jobs</Link>
            <Link to="/add-job" className="vendor-link">Add Job (Vendor)</Link> 
            <Link to="/register" className="register-link">Register Account</Link> {/* <-- NEW LINK */}
          </div>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<JobList />} />
          <Route path="/jobs" element={<JobList />} />
          <Route path="/jobs/:jobId" element={<JobDetail />} />
          <Route path="/add-job" element={<VendorJobForm />} />
          <Route path="/register" element={<UserCreationForm />} /> {/* <-- NEW ROUTE */}
          <Route path="*" element={<h2>404 Page Not Found</h2>} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;