import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const EmployerProfile = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({ company_name: '', website: '', description: '' });
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/profile').then(res => {
      if (res.data) setForm({
        company_name: res.data.company_name || '',
        website: res.data.website || '',
        description: res.data.description || '',
      });
    });
  }, []);

 const saveProfile = async () => {
  setLoading(true);
  try {
    const res = await api.put('/profile', form);
    console.log('Response:', res.data);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
    alert('Profile saved successfully! ✅');
  } catch (err) {
    console.error('Error:', err);
    alert('Failed to save profile: ' + err.message);
  }
  setLoading(false);
};

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0f172a, #1e3a5f)', padding: '2rem', color: 'white' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: '800' }}>🏢 Company Profile</h1>
        <p style={{ color: '#94a3b8', marginTop: '4px' }}>Update your company information</p>
      </div>

      <div style={{ maxWidth: '700px', margin: '2rem auto', padding: '0 1.5rem' }}>

        {/* Success message */}
        {saved && (
          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '12px 16px', marginBottom: '1.5rem', color: '#166534', fontWeight: '600' }}>
            ✅ Profile saved successfully!
          </div>
        )}

        {/* Profile Form */}
        <div style={{ background: 'white', borderRadius: '16px', padding: '2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>

          {/* Company Avatar */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #2563eb, #60a5fa)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: '800', color: 'white', margin: '0 auto 1rem', boxShadow: '0 8px 24px rgba(37,99,235,0.3)' }}>
              {form.company_name?.[0]?.toUpperCase() || '🏢'}
            </div>
            <h2 style={{ fontWeight: '800', color: '#0f172a', fontSize: '1.3rem' }}>
              {form.company_name || 'Your Company'}
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{user?.name}</p>
          </div>

          {/* Form Fields */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <div>
              <label style={labelStyle}>Company Name</label>
              <input
                value={form.company_name}
                onChange={e => setForm({ ...form, company_name: e.target.value })}
                placeholder='e.g. TechCorp Pvt Ltd'
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Website</label>
              <input
                value={form.website}
                onChange={e => setForm({ ...form, website: e.target.value })}
                placeholder='e.g. https://techcorp.com'
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Company Description</label>
              <textarea
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                placeholder='Tell job seekers about your company, culture, and what makes you unique...'
                style={{ ...inputStyle, height: '120px', resize: 'vertical' }}
              />
            </div>

            <button onClick={saveProfile} disabled={loading} style={{ background: 'linear-gradient(135deg, #2563eb, #3b82f6)', color: 'white', border: 'none', borderRadius: '12px', padding: '14px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(37,99,235,0.3)', marginTop: '0.5rem' }}>
              {loading ? 'Saving...' : '💾 Save Profile'}
            </button>
          </div>
        </div>

        {/* Info Card */}
        <div style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', marginTop: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontWeight: '700', marginBottom: '1rem', color: '#0f172a' }}>💡 Why complete your profile?</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              'Job seekers trust companies with complete profiles',
              'Your company description shows on every job listing',
              'Increases the number of quality applicants',
            ].map(tip => (
              <div key={tip} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <span style={{ color: '#2563eb', fontWeight: '700' }}>✓</span>
                <p style={{ color: '#475569', fontSize: '0.9rem' }}>{tip}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

const labelStyle = { display: 'block', color: '#475569', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' };
const inputStyle = { width: '100%', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '12px 14px', fontSize: '0.95rem', outline: 'none', fontFamily: 'inherit', background: '#f8fafc' };

export default EmployerProfile;