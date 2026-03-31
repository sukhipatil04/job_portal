import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register, handleSubmit } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await api.post('/auth/register', data);
      login(res.data.token, { role: res.data.role });
      navigate(res.data.role === 'seeker' ? '/dashboard/seeker' : '/dashboard/employer');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px', padding: '3rem', width: '100%', maxWidth: '440px', boxShadow: '0 25px 50px rgba(0,0,0,0.3)' }}>

        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ width: '60px', height: '60px', background: 'linear-gradient(135deg, #2563eb, #60a5fa)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', margin: '0 auto 1rem', boxShadow: '0 8px 24px rgba(37,99,235,0.4)' }}>🚀</div>
          <h2 style={{ color: 'white', fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.5rem' }}>Create Account</h2>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Join thousands of job seekers and employers</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={labelStyle}>Full Name</label>
            <input {...register('name')} placeholder='Enter your full name' style={inputStyle} required />
          </div>
          <div>
            <label style={labelStyle}>Email Address</label>
            <input {...register('email')} type='email' placeholder='you@example.com' style={inputStyle} required />
          </div>
          <div>
            <label style={labelStyle}>Password</label>
            <input {...register('password')} type='password' placeholder='Create a strong password' style={inputStyle} required />
          </div>
          <div>
            <label style={labelStyle}>I am a...</label>
            <select {...register('role')} style={inputStyle}>
              <option value='seeker'>👤 Job Seeker</option>
              <option value='employer'>🏢 Employer</option>
            </select>
          </div>
          <button type='submit' style={{ background: 'linear-gradient(135deg, #2563eb, #3b82f6)', color: 'white', border: 'none', borderRadius: '12px', padding: '14px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', marginTop: '0.5rem', boxShadow: '0 4px 15px rgba(37,99,235,0.4)' }}>
            Create Account →
          </button>
        </form>

        <p style={{ textAlign: 'center', color: '#64748b', marginTop: '1.5rem', fontSize: '0.9rem' }}>
          Already have an account?{' '}
          <Link to='/login' style={{ color: '#60a5fa', fontWeight: '600', textDecoration: 'none' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

const labelStyle = { display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' };
const inputStyle = { width: '100%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', padding: '12px 14px', color: 'white', fontSize: '0.95rem', outline: 'none' };

export default Register;