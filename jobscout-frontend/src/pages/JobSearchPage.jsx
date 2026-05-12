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
    
    // Skip local storage tracking since the UI for search history has been removed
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
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', color: 'black', letterSpacing: '-0.025em' }}>
          Find your job
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'black', maxWidth: '600px', margin: '0 auto', fontWeight: '500' }}>
          Search job opportunities based on your roles
        </p>
      </div>

      <SearchBar onSearch={handleSearch} isLoading={loading} />

      {error ? (
        <div style={{ backgroundColor: 'white', color: 'black', border: '2px solid black', padding: '1rem', textAlign: 'center', maxWidth: '800px', margin: '0 auto', fontWeight: 'bold' }}>
          {error}
        </div>
      ) : loading ? (
        <Loader count={6} />
      ) : searched && jobs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'black' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'black' }}>No jobs found</h3>
          <p style={{ fontWeight: '500' }}>We couldn't find any jobs matching your search. Try different keywords or location.</p>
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
