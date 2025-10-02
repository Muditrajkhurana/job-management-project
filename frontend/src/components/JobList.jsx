import React, { useState, useEffect } from 'react';
import api from '../api';

function JobList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        // This endpoint is defined in UserController
        const response = await api.get('/users/jobs'); 
        setJobs(response.data);
      } catch (err) {
        setError('Failed to fetch jobs. Check if the backend is running and you are logged in.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (loading) return <div>Loading jobs...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="job-list-container">
      <h2>All Available Jobs</h2>
      {jobs.length === 0 ? (
        <p>No jobs available.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Description</th>
              <th>Vendor ID</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map(job => (
              <tr key={job.jobId}>
                <td>{job.jobId}</td>
                <td>{job.title}</td>
                <td>{job.description.substring(0, 50)}...</td>
                <td>{job.vendor?.userId}</td>
                <td>{job.status}</td>
                <td><button onClick={() => alert(`Applying for Job ID: ${job.jobId}`)}>Apply</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default JobList;