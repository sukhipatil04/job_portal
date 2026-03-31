import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)', padding: '0 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px', position: 'sticky', top: 0, zIndex: 1000, boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>

      <Link to='/' style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
       
        <span style={{ fontSize: '1.2rem', fontWeight: '800', color: 'white' }}>Job<span style={{ color: '#60a5fa' }}>Portal</span></span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Link to='/jobs' style={navLinkStyle}>🔍 Find Jobs</Link>

        {!user ? (
          <>
            <Link to='/login' style={navLinkStyle}>Login</Link>
            <Link to='/register' style={navLinkStyle}>Register</Link>
          </>
        ) : (
          <>
            {user.role === 'seeker' && <Link to='/dashboard/seeker' style={navLinkStyle}>📋 Dashboard</Link>}
            {user.role === 'employer' && <Link to='/dashboard/employer' style={navLinkStyle}>📊 Dashboard</Link>}
            {user.role === 'employer' && <Link to='/profile/employer' style={navLinkStyle}>👤 Profile</Link>}
            {user.role === 'admin' && <Link to='/dashboard/admin' style={navLinkStyle}>⚙️ Admin</Link>}
            <button onClick={handleLogout} style={{ ...navLinkStyle, background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', color: '#fca5a5', cursor: 'pointer', padding: '8px 14px' }}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

const navLinkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontSize: '0.9rem',
  fontWeight: '500',
  padding: '8px 12px',
  borderRadius: '8px',
};

export default Navbar;