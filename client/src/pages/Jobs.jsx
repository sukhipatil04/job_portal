import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState('');

  const fetchJobs = async () => {
    try {
      let url = '/jobs?';
      if (keyword) url += `keyword=${keyword}&`;
      if (location) url += `location=${location}&`;
      if (jobType) url += `job_type=${jobType}`;
      const res = await api.get(url);
      console.log('Jobs:', res.data);
      setJobs(res.data);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9' }}>
      <div style={{ background: 'linear-gradient(135deg, #0f172a, #1e3a5f)', padding: '3rem 2rem', textAlign: 'center' }}>
        <h1 style={{ color: 'white', fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>
          Find Your <span style={{ color: '#60a5fa' }}>Dream Job</span>
        </h1>
        <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>Thousands of opportunities waiting for you</p>
        <div style={{ display: 'flex', gap: '12px', maxWidth: '800px', margin: '0 auto', flexWrap: 'wrap', justifyContent: 'center' }}>
          <input
            placeholder='🔍 Job title or keyword'
            style={searchInput}
            value={keyword}
            onChange={e => setKeyword(e.target.value)}
          />
          <input
            placeholder='📍 Location'
            style={searchInput}
            value={location}
            onChange={e => setLocation(e.target.value)}
          />
          <select style={{ ...searchInput, maxWidth: '160px' }} value={jobType} onChange={e => setJobType(e.target.value)}>
            <option value=''>All Types</option>
            <option value='full-time'>Full-Time</option>
            <option value='part-time'>Part-Time</option>
            <option value='remote'>Remote</option>
            <option value='contract'>Contract</option>
          </select>
          <button onClick={fetchJobs} style={{ background: '#2563eb', color: 'white', border: 'none', borderRadius: '12px', padding: '12px 28px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer' }}>
            Search
          </button>
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '2rem auto', padding: '0 1.5rem' }}>
        <p style={{ fontWeight: '700', marginBottom: '1rem', color: '#0f172a' }}>{jobs.length} Jobs Found</p>

        {jobs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', background: 'white', borderRadius: '16px' }}>
            <div style={{ fontSize: '3rem' }}>😔</div>
            <p style={{ color: '#64748b', marginTop: '1rem' }}>No jobs found.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {jobs.map(job => (
              <div key={job.id} style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0f172a' }}>{job.title}</h3>
                    <p style={{ color: '#64748b', fontSize: '0.85rem', margin: '4px 0' }}>
                      {job.company_name || job.employer_name} · {job.location}
                    </p>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                      <span style={{ background: '#dbeafe', color: '#1e40af', padding: '4px 10px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: '600' }}>{job.job_type}</span>
                      <span style={{ background: '#f0fdf4', color: '#166534', padding: '4px 10px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: '600' }}>
                        ₹{job.salary_min?.toLocaleString()} – ₹{job.salary_max?.toLocaleString()}
                      </span>
                      {job.skills_required && (
                        <span style={{ background: '#f1f5f9', color: '#475569', padding: '4px 10px', borderRadius: '20px', fontSize: '0.78rem' }}>
                          🛠 {job.skills_required}
                        </span>
                      )}
                    </div>
                  </div>
                  <Link to={`/jobs/${job.id}`} style={{ background: '#2563eb', color: 'white', textDecoration: 'none', padding: '10px 20px', borderRadius: '10px', fontSize: '0.88rem', fontWeight: '600', marginLeft: '1rem', whiteSpace: 'nowrap' }}>
                    View →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const searchInput = {
  flex: 1, minWidth: '180px',
  background: 'rgba(255,255,255,0.1)',
  border: '1px solid rgba(255,255,255,0.15)',
  borderRadius: '12px', padding: '12px 16px',
  color: 'white', fontSize: '0.95rem', outline: 'none',
};

export default Jobs;