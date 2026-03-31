import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const EmployerDashboard = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', location: '', salary_min: '', salary_max: '', job_type: 'full-time', skills_required: '' });

  useEffect(() => { fetchJobs(); }, []);

  const fetchJobs = async () => {
    const res = await api.get('/jobs');
    const myJobs = res.data.filter(j => j.employer_id === user?.id);
    setJobs(myJobs);
  };
  const deleteJob = async (jobId) => {
  const confirm = window.confirm('Are you sure you want to delete this job?');
  if (!confirm) return;
  try {
    await api.delete(`/jobs/${jobId}`);
    setJobs(jobs.filter(j => j.id !== jobId));
    alert('Job deleted successfully! ✅');
  } catch (err) {
    alert(err.response?.data?.message || 'Failed to delete job');
  }
   };

  const postJob = async () => {
    try {
      await api.post('/jobs', form);
      alert('Job posted successfully!');
      setShowForm(false);
      setForm({ title: '', description: '', location: '', salary_min: '', salary_max: '', job_type: 'full-time', skills_required: '' });
      fetchJobs();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to post job');
    }
  };

  const viewApplicants = async (jobId, jobTitle) => {
    const res = await api.get(`/applications/job/${jobId}`);
    setApplicants(res.data);
    setSelectedJob(jobTitle);
  };

  const updateStatus = async (appId, status) => {
    await api.put(`/applications/${appId}/status`, { status });
    setApplicants(applicants.map(a => a.id === appId ? { ...a, status } : a));
  };

  const statusColors = {
    pending: { bg: '#fef9c3', color: '#854d0e' },
    viewed: { bg: '#dbeafe', color: '#1e40af' },
    shortlisted: { bg: '#dcfce7', color: '#166534' },
    rejected: { bg: '#fee2e2', color: '#991b1b' },
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0f172a, #1e3a5f)', padding: '2rem', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800' }}>🏢 Employer Dashboard</h1>
          <p style={{ color: '#94a3b8', marginTop: '4px' }}>Manage your job listings</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={{ background: '#2563eb', color: 'white', border: 'none', borderRadius: '12px', padding: '12px 24px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(37,99,235,0.4)' }}>
          {showForm ? '✕ Cancel' : '+ Post Job'}
        </button>
      </div>

      <div style={{ maxWidth: '900px', margin: '2rem auto', padding: '0 1.5rem' }}>

        {/* Post Job Form */}
        {showForm && (
          <div style={{ background: 'white', borderRadius: '16px', padding: '2rem', marginBottom: '2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
            <h2 style={{ fontWeight: '700', marginBottom: '1.5rem', color: '#0f172a' }}>📝 Post a New Job</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {[
                { key: 'title', label: 'Job Title', placeholder: 'e.g. React Developer' },
                { key: 'location', label: 'Location', placeholder: 'e.g. Bangalore' },
                { key: 'salary_min', label: 'Min Salary (₹)', placeholder: 'e.g. 30000' },
                { key: 'salary_max', label: 'Max Salary (₹)', placeholder: 'e.g. 60000' },
                { key: 'skills_required', label: 'Skills Required', placeholder: 'e.g. React, Node.js' },
              ].map(field => (
                <div key={field.key}>
                  <label style={labelStyle}>{field.label}</label>
                  <input
                    placeholder={field.placeholder}
                    value={form[field.key]}
                    onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              ))}
              <div>
                <label style={labelStyle}>Job Type</label>
                <select value={form.job_type} onChange={e => setForm({ ...form, job_type: e.target.value })} style={inputStyle}>
                  <option value='full-time'>Full-Time</option>
                  <option value='part-time'>Part-Time</option>
                  <option value='remote'>Remote</option>
                  <option value='contract'>Contract</option>
                </select>
              </div>
            </div>
            <div style={{ marginTop: '1rem' }}>
              <label style={labelStyle}>Job Description</label>
              <textarea
                placeholder='Describe the role, responsibilities...'
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                style={{ ...inputStyle, height: '100px', resize: 'vertical' }}
              />
            </div>
            <button onClick={postJob} style={{ marginTop: '1rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '12px', padding: '12px 28px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(37,99,235,0.3)' }}>
              Post Job →
            </button>
          </div>
        )}

        {/* Stats */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {[
            { label: 'Jobs Posted', value: jobs.length, icon: '💼' },
            { label: 'Active Jobs', value: jobs.filter(j => j.status === 'active').length, icon: '✅' },
          ].map(stat => (
            <div key={stat.label} style={{ flex: 1, minWidth: '150px', background: 'white', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>{stat.icon}</div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a' }}>{stat.value}</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Jobs List */}
        <h2 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem', color: '#0f172a' }}>My Job Listings</h2>
        {jobs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', background: 'white', borderRadius: '16px' }}>
            <div style={{ fontSize: '3rem' }}>📭</div>
            <p style={{ color: '#64748b', marginTop: '1rem' }}>No jobs posted yet. Click "+ Post Job" to start!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            {jobs.map(job => (
              <div key={job.id} style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>{job.title}</h3>
                  <p style={{ color: '#64748b', fontSize: '0.85rem' }}>{job.location} · {job.job_type}</p>
                  <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginTop: '4px' }}>₹{job.salary_min?.toLocaleString()} – ₹{job.salary_max?.toLocaleString()}</p>
                </div>
               <div style={{ display: 'flex', gap: '8px' }}>
             <button onClick={() => viewApplicants(job.id, job.title)} style={{ background: '#f1f5f9', color: '#0f172a', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '8px 16px', fontSize: '0.88rem', fontWeight: '600', cursor: 'pointer' }}>
            👥 View Applicants
          </button>
           <button onClick={() => deleteJob(job.id)} style={{ background: '#fee2e2', color: '#991b1b', border: '1px solid #fecaca', borderRadius: '10px', padding: '8px 16px', fontSize: '0.88rem', fontWeight: '600', cursor: 'pointer' }}>
            🗑 Delete
         </button>
           </div>
              </div>
            ))}
          </div>
        )}

        {/* Applicants Section */}
        {selectedJob && (
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem', color: '#0f172a' }}>
              👥 Applicants for: {selectedJob}
            </h2>
            {applicants.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', background: 'white', borderRadius: '16px' }}>
                <div style={{ fontSize: '3rem' }}>📭</div>
                <p style={{ color: '#64748b', marginTop: '1rem' }}>No applicants yet</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {applicants.map(app => (
                  <div key={app.id} style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h3 style={{ fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>{app.seeker_name}</h3>
                        <p style={{ color: '#64748b', fontSize: '0.85rem' }}>{app.email}</p>
                        {app.skills && <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginTop: '4px' }}>🛠 {app.skills}</p>}
                        {app.resume_url && (
                          <a href={`http://localhost:5000${app.resume_url}`} target='_blank' rel='noreferrer' style={{ color: '#2563eb', fontSize: '0.85rem', fontWeight: '600', textDecoration: 'none', marginTop: '4px', display: 'inline-block' }}>
                            📄 View Resume
                          </a>
                        )}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
                        <span style={{ background: statusColors[app.status]?.bg, color: statusColors[app.status]?.color, padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>
                          {app.status}
                        </span>
                        <select
                          value={app.status}
                          onChange={e => updateStatus(app.id, e.target.value)}
                          style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '6px 10px', fontSize: '0.82rem', cursor: 'pointer', outline: 'none' }}
                        >
                          <option value='pending'>Pending</option>
                          <option value='viewed'>Viewed</option>
                          <option value='shortlisted'>Shortlisted</option>
                          <option value='rejected'>Rejected</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const labelStyle = { display: 'block', color: '#475569', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' };
const inputStyle = { width: '100%', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '10px 14px', fontSize: '0.95rem', outline: 'none', fontFamily: "'Plus Jakarta Sans', sans-serif", background: '#f8fafc' };

export default EmployerDashboard;