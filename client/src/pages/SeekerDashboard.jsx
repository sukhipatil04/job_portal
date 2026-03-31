import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const SeekerDashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeUrl, setResumeUrl] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    api.get('/applications/my').then(res => setApplications(res.data));
    api.get('/profile').then(res => {
      if (res.data.resume_url) setResumeUrl(res.data.resume_url);
    });
  }, []);

  const uploadResume = async () => {
    if (!resumeFile) return alert('Please select a file');
    setUploading(true);
    const formData = new FormData();
    formData.append('resume', resumeFile);
    try {
      const res = await api.post('/profile/resume', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResumeUrl(res.data.url);
      alert('Resume uploaded successfully! ✅');
    } catch (err) {
      alert('Upload failed');
    }
    setUploading(false);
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
      <div style={{ background: 'linear-gradient(135deg, #0f172a, #1e3a5f)', padding: '2rem', color: 'white' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: '800' }}>
          👋 Welcome, {user?.name || 'Seeker'}!
        </h1>
        <p style={{ color: '#94a3b8', marginTop: '4px' }}>Track your job applications here</p>
      </div>

      <div style={{ maxWidth: '900px', margin: '2rem auto', padding: '0 1.5rem' }}>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {[
            { label: 'Total Applied', value: applications.length, icon: '📋' },
            { label: 'Shortlisted', value: applications.filter(a => a.status === 'shortlisted').length, icon: '⭐' },
            { label: 'Pending', value: applications.filter(a => a.status === 'pending').length, icon: '⏳' },
            { label: 'Rejected', value: applications.filter(a => a.status === 'rejected').length, icon: '❌' },
          ].map(stat => (
            <div key={stat.label} style={{ flex: 1, minWidth: '150px', background: 'white', borderRadius: '16px', padding: '1.2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '8px' }}>{stat.icon}</div>
              <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0f172a' }}>{stat.value}</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Resume Upload */}
        <div style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', color: '#0f172a' }}>📄 My Resume</h2>
          {resumeUrl && (
            <div style={{ marginBottom: '1rem', padding: '10px 14px', background: '#f0fdf4', borderRadius: '10px', border: '1px solid #bbf7d0' }}>
              <a href={`http://localhost:5000${resumeUrl}`} target='_blank' rel='noreferrer' style={{ color: '#166534', fontWeight: '600', textDecoration: 'none' }}>
                ✅ Resume uploaded — Click to view
              </a>
            </div>
          )}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              type='file'
              accept='.pdf'
              onChange={e => setResumeFile(e.target.files[0])}
              style={{ flex: 1, border: '1px solid #e2e8f0', borderRadius: '10px', padding: '10px', fontSize: '0.9rem', background: '#f8fafc' }}
            />
            <button onClick={uploadResume} disabled={uploading} style={{ background: '#2563eb', color: 'white', border: 'none', borderRadius: '10px', padding: '12px 24px', fontWeight: '700', cursor: 'pointer', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
              {uploading ? 'Uploading...' : '⬆️ Upload Resume'}
            </button>
          </div>
          <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginTop: '8px' }}>Only PDF files accepted</p>
        </div>

        {/* Applications */}
        <h2 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem', color: '#0f172a' }}>My Applications</h2>
        {applications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', background: 'white', borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
            <h3 style={{ color: '#0f172a', marginBottom: '0.5rem' }}>No applications yet</h3>
            <p style={{ color: '#64748b' }}>Start applying to jobs!</p>
            <a href='/jobs' style={{ display: 'inline-block', marginTop: '1rem', background: '#2563eb', color: 'white', padding: '10px 24px', borderRadius: '10px', textDecoration: 'none', fontWeight: '600' }}>
              Browse Jobs →
            </a>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {applications.map(app => (
              <div key={app.id} style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>{app.job_title}</h3>
                  <p style={{ color: '#64748b', fontSize: '0.85rem' }}>{app.company_name} · {app.location}</p>
                  <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginTop: '4px' }}>Applied: {new Date(app.applied_at).toLocaleDateString()}</p>
                </div>
                <span style={{ background: statusColors[app.status]?.bg, color: statusColors[app.status]?.color, padding: '6px 14px', borderRadius: '20px', fontSize: '0.82rem', fontWeight: '600', whiteSpace: 'nowrap' }}>
                  {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                </span>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default SeekerDashboard;