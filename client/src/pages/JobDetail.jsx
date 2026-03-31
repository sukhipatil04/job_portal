import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const JobDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [applied, setApplied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    api.get(`/jobs/${id}`).then(res => setJob(res.data));
  }, [id]);

  const handleApply = async () => {
    if (!user) { navigate('/login'); return; }
    setLoading(true);
    try {
      await api.post(`/applications/${id}`, { cover_letter: coverLetter });
      setApplied(true);
      setShowForm(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to apply');
    }
    setLoading(false);
  };

  if (!job) return (
    <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b' }}>Loading job...</div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0f172a, #1e3a5f)', padding: '2rem', color: 'white' }}>
        <button onClick={() => navigate('/jobs')} style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer', marginBottom: '1rem', fontSize: '0.9rem' }}>
          ← Back to Jobs
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '60px', height: '60px', background: 'linear-gradient(135deg, #2563eb, #60a5fa)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: '800', color: 'white' }}>
            {(job.company_name || job.employer_name || 'C')[0].toUpperCase()}
          </div>
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '4px' }}>{job.title}</h1>
            <p style={{ color: '#94a3b8' }}>{job.company_name || job.employer_name} · {job.location}</p>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1.5rem' }}>
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>

          {/* Left - Job Info */}
          <div style={{ flex: 2, minWidth: '280px' }}>

            {/* Tags */}
            <div style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', marginBottom: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ background: '#dbeafe', color: '#1e40af', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600' }}>{job.job_type}</span>
                <span style={{ background: '#f0fdf4', color: '#166534', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600' }}>💰 ₹{job.salary_min?.toLocaleString()} – ₹{job.salary_max?.toLocaleString()}</span>
                <span style={{ background: '#f1f5f9', color: '#475569', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem' }}>📍 {job.location}</span>
              </div>
            </div>

            {/* Description */}
            <div style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', marginBottom: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
              <h2 style={{ fontWeight: '700', marginBottom: '1rem', color: '#0f172a' }}>📄 Job Description</h2>
              <p style={{ color: '#475569', lineHeight: '1.7', fontSize: '0.95rem' }}>{job.description}</p>
            </div>

            {/* Skills */}
            {job.skills_required && (
              <div style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', marginBottom: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
                <h2 style={{ fontWeight: '700', marginBottom: '1rem', color: '#0f172a' }}>🛠 Skills Required</h2>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {job.skills_required.split(',').map(skill => (
                    <span key={skill} style={{ background: '#f1f5f9', color: '#475569', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '500', border: '1px solid #e2e8f0' }}>
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right - Apply Card */}
          <div style={{ flex: 1, minWidth: '220px' }}>
            <div style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0', position: 'sticky', top: '80px' }}>
              <h3 style={{ fontWeight: '700', marginBottom: '1rem', color: '#0f172a' }}>Ready to Apply?</h3>

              {applied ? (
                <div style={{ textAlign: 'center', padding: '1rem' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>🎉</div>
                  <p style={{ color: '#166534', fontWeight: '700' }}>Applied Successfully!</p>
                  <p style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '4px' }}>Track status in your dashboard</p>
                  <button onClick={() => navigate('/dashboard/seeker')} style={{ marginTop: '1rem', background: '#f1f5f9', color: '#0f172a', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '8px 16px', cursor: 'pointer', fontWeight: '600', width: '100%' }}>
                    View Dashboard →
                  </button>
                </div>
              ) : (
                <>
                  {!showForm ? (
                    <button onClick={() => user ? setShowForm(true) : navigate('/login')} style={{ width: '100%', background: 'linear-gradient(135deg, #2563eb, #3b82f6)', color: 'white', border: 'none', borderRadius: '12px', padding: '14px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(37,99,235,0.3)' }}>
                      {user ? 'Apply Now →' : 'Login to Apply'}
                    </button>
                  ) : (
                    <>
                      <textarea
                        placeholder='Write a short cover letter (optional)...'
                        value={coverLetter}
                        onChange={e => setCoverLetter(e.target.value)}
                        style={{ width: '100%', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '10px', fontSize: '0.88rem', outline: 'none', resize: 'vertical', height: '120px', marginBottom: '10px', fontFamily: 'inherit' }}
                      />
                      <button onClick={handleApply} disabled={loading} style={{ width: '100%', background: 'linear-gradient(135deg, #2563eb, #3b82f6)', color: 'white', border: 'none', borderRadius: '12px', padding: '12px', fontSize: '0.95rem', fontWeight: '700', cursor: 'pointer', marginBottom: '8px' }}>
                        {loading ? 'Submitting...' : 'Submit Application →'}
                      </button>
                      <button onClick={() => setShowForm(false)} style={{ width: '100%', background: '#f1f5f9', color: '#64748b', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '10px', fontSize: '0.88rem', cursor: 'pointer' }}>
                        Cancel
                      </button>
                    </>
                  )}
                </>
              )}

              {/* Company Info */}
              {job.company_desc && (
                <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #e2e8f0' }}>
                  <h4 style={{ fontWeight: '700', marginBottom: '8px', color: '#0f172a', fontSize: '0.9rem' }}>About Company</h4>
                  <p style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: '1.6' }}>{job.company_desc}</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default JobDetail;