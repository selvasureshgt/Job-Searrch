import React, { useState } from 'react';
import { MapPin, DollarSign, Calendar, Bookmark, Briefcase, ExternalLink, BookmarkCheck } from 'lucide-react';
import api from '../api/axios';

const JobCard = ({ job, isSavedPage, onRemove }) => {
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(isSavedPage);

  const handleSave = async () => {
    if (saved) return;
    setIsSaving(true);
    try {
      await api.post('/jobs/save', {
        jobId: job.jobId || job.id, // Handles both RapidAPI format and DB format
        title: job.title,
        company: job.company,
        location: job.location,
        salary: job.salary,
        jobType: job.jobType,
        postedDate: job.postedDate,
        applyUrl: job.applyUrl,
      });
      setSaved(true);
    } catch (err) {
      console.error('Error saving job:', err);
      if (err.response?.status === 400) {
        setSaved(true); // Already saved
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemove = async () => {
    try {
      await api.delete(`/jobs/saved/${job.id}`);
      if (onRemove) onRemove(job.id);
    } catch (err) {
      console.error('Error removing job:', err);
    }
  };

  return (
    <div className="job-card">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.25rem' }}>{job.title}</h3>
          <p style={{ color: 'var(--text-muted)', fontWeight: '500' }}>{job.company}</p>
        </div>
        {!isSavedPage ? (
          <button 
            onClick={handleSave} 
            disabled={saved || isSaving}
            title={saved ? "Saved" : "Save Job"}
            style={{ background: 'none', color: saved ? 'var(--primary-color)' : 'var(--text-muted)' }}
          >
            {saved ? <BookmarkCheck size={24} /> : <Bookmark size={24} />}
          </button>
        ) : (
          <button 
            onClick={handleRemove}
            title="Remove Job"
            style={{ background: 'none', color: '#ef4444' }}
          >
            <BookmarkCheck size={24} />
          </button>
        )}
      </div>

      <div className="flex flex-col gap-2 mb-6" style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <div className="flex items-center gap-2">
          <MapPin size={16} /> <span>{job.location || 'Remote'}</span>
        </div>
        {job.salary && job.salary !== 'Not Disclosed' && (
          <div className="flex items-center gap-2">
            <DollarSign size={16} /> <span>{job.salary}</span>
          </div>
        )}
        {job.jobType && (
          <div className="flex items-center gap-2">
            <Briefcase size={16} /> <span>{job.jobType}</span>
          </div>
        )}
        {job.postedDate && (
          <div className="flex items-center gap-2">
            <Calendar size={16} /> <span>{new Date(job.postedDate).toLocaleDateString()}</span>
          </div>
        )}
      </div>

      <div className="mt-auto flex justify-between items-center">
        {job.jobType && <span className="badge">{job.jobType.replace('_', ' ')}</span>}
        
        {job.applyUrl && (
          <a 
            href={job.applyUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-primary flex items-center gap-2"
            style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
          >
            Apply Now <ExternalLink size={16} />
          </a>
        )}
      </div>
    </div>
  );
};

export default JobCard;
