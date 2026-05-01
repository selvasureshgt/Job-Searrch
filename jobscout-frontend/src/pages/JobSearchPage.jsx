import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import JobCard from '../components/JobCard';
import Loader from '../components/Loader';
import api from '../api/axios';

const JobSearchPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState(null);

  const locationHook = useLocation();

  useEffect(() => {
    const searchParams = new URLSearchParams(locationHook.search);
    const roleParam = searchParams.get('role');
    const locParam = searchParams.get('location');
    if (roleParam && locParam) {
      handleSearch(roleParam, locParam);
    }
  }, [locationHook.search]);

  const handleSearch = async (role, location) => {
    setLoading(true);
    setSearched(true);
    setError(null);
    
    // Save to local storage for search history
    const queryStr = `${role} in ${location}`;
    try {
      const existingHistory = JSON.parse(localStorage.getItem('searchHistory') || '[]');
      if (!existingHistory.includes(queryStr)) {
        const newHistory = [...existingHistory, queryStr];
        localStorage.setItem('searchHistory', JSON.stringify(newHistory));
      }
    } catch (e) {
      console.error('Failed to save search history', e);
    }
    try {
      // Pass role and location directly, matching backend expected req.query
      const res = await api.get('/jobs/search', { params: { role, location } });
      
      if (res.data && res.data.data) {
        // Backend already maps the job objects, so just use them directly
        setJobs(res.data.data);
      }
    } catch (err) {
      console.error('Job search failed', err);
      if (err.response?.status === 429) {
        setError('API limit reached. Please try again later.');
      } else if (err.response?.status === 400) {
        setError(err.response.data.message || 'Invalid search parameters.');
      } else {
        setError('Failed to fetch jobs. Please try again.');
      }
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '3rem 1.5rem', minHeight: '100vh' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--text-main)', letterSpacing: '-0.025em' }}>
          Find your next <span style={{ color: 'var(--primary-color)' }}>Dream Job</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          Discover thousands of jobs perfectly matched for your skills and career aspirations.
        </p>
      </div>

      <SearchBar onSearch={handleSearch} isLoading={loading} />

      {error ? (
        <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '1rem', borderRadius: '12px', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          {error}
        </div>
      ) : loading ? (
        <Loader count={6} />
      ) : searched && jobs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-main)' }}>No jobs found</h3>
          <p>We couldn't find any jobs matching your search. Try different keywords or location.</p>
        </div>
      ) : (
        <div className="jobs-grid">
          {jobs.map((job) => (
            <JobCard key={job.jobId} job={job} />
          ))}
        </div>
      )}
    </div>
  );
};

export default JobSearchPage;
