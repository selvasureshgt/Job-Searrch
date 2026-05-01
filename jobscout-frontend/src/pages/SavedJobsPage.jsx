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
        <div style={{ backgroundColor: '#e0e7ff', padding: '1rem', borderRadius: '12px', color: 'var(--primary-color)' }}>
          <Bookmark size={32} />
        </div>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>Saved Jobs</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem' }}>
            Keep track of the opportunities you love.
          </p>
        </div>
      </header>

      {loading ? (
        <Loader count={4} />
      ) : jobs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '5rem 0', backgroundColor: 'var(--surface)', borderRadius: '16px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)' }}>
          <Bookmark size={48} color="#cbd5e1" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem' }}>No saved jobs yet</h3>
          <p style={{ color: 'var(--text-muted)' }}>Jobs you save will appear here for easy access later.</p>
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
