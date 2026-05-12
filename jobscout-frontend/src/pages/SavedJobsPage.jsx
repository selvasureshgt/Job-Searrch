import React, { useEffect, useState } from 'react';
import { Bookmark } from 'lucide-react';
import api from '../api/axios';
import JobCard from '../components/JobCard';
import Loader from '../components/Loader';

const SavedJobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSavedJobs = async () => {
      try {
        const res = await api.get('/jobs/saved');
        if (res.data.success) {
          setJobs(res.data.data);
        }
      } catch (error) {
        console.error('Failed to fetch saved jobs', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSavedJobs();
  }, []);

  const handleRemove = (jobId) => {
    setJobs((prev) => prev.filter(job => job.id !== jobId));
  };

  return (
    <div className="container" style={{ padding: '3rem 1.5rem' }}>
      <header className="flex items-center gap-3" style={{ marginBottom: '3rem' }}>
        <div style={{ backgroundColor: 'white', padding: '1rem', border: '2px solid black', color: 'black' }}>
          <Bookmark size={32} />
        </div>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>Saved Jobs</h1>
          <p style={{ color: 'black', fontSize: '1.125rem', fontWeight: '500' }}>
            Keep track of the opportunities you love.
          </p>
        </div>
      </header>

      {loading ? (
        <Loader count={4} />
      ) : jobs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '5rem 0', backgroundColor: 'white', border: '2px solid black' }}>
          <Bookmark size={48} color="black" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'black', marginBottom: '0.5rem' }}>No saved jobs yet</h3>
          <p style={{ color: 'black', fontWeight: 'bold' }}>Jobs you save will appear here for easy access later.</p>
        </div>
      ) : (
        <div className="jobs-grid">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} isSavedPage={true} onRemove={handleRemove} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedJobsPage;
