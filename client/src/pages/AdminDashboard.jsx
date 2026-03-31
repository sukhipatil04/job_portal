import { useState, useEffect } from 'react';
import api from '../api/axios';

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [employers, setEmployers] = useState([]);

  useEffect(() => {
    api.get('/admin/stats').then(res => setStats(res.data));
    api.get('/admin/employers').then(res => setEmployers(res.data));
  }, []);

  const approveEmployer = async (id) => {
    await api.put(`/admin/employers/${id}/approve`);
    setEmployers(employers.map(e => e.id === id ? { ...e, is_approved: 1 } : e));
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0f172a, #1e3a5f)', padding: '2rem', color: 'white' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: '800' }}>⚙️ Admin Dashboard</h1>
        <p style={{ color: '#94a3b8', marginTop: '4px' }}>Manage your platform</p>
      </div>

      <div style={{ maxWidth: '900px', margin: '2rem auto', padding: '0 1.5rem' }}>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {[
            { label: 'Total Users', value: stats.users || 0, icon: '👥' },
            { label: 'Total Jobs', value: stats.jobs || 0, icon: '💼' },
            { label: 'Applications', value: stats.applications || 0, icon: '📋' },
          ].map(stat => (
            <div key={stat.label} style={{ flex: 1, minWidth: '150px', background: 'white', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>{stat.icon}</div>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a' }}>{stat.value}</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Employers List */}
        <h2 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem', color: '#0f172a' }}>
          🏢 Employer Approvals
        </h2>

        {employers.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', background: 'white', borderRadius: '16px' }}>
            <div style={{ fontSize: '3rem' }}>✅</div>
            <p style={{ color: '#64748b', marginTop: '1rem' }}>No pending employers</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {employers.map(emp => (
              <div key={emp.id} style={{ background: 'white', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>
                    {emp.company_name || 'No company name'}
                  </h3>
                  <p style={{ color: '#64748b', fontSize: '0.85rem' }}>{emp.name} · {emp.email}</p>
                </div>
                {emp.is_approved ? (
                  <span style={{ background: '#dcfce7', color: '#166534', padding: '6px 14px', borderRadius: '20px', fontSize: '0.82rem', fontWeight: '600' }}>
                    ✅ Approved
                  </span>
                ) : (
                  <button onClick={() => approveEmployer(emp.id)} style={{ background: '#2563eb', color: 'white', border: 'none', borderRadius: '10px', padding: '8px 18px', fontSize: '0.88rem', fontWeight: '600', cursor: 'pointer' }}>
                    Approve
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;