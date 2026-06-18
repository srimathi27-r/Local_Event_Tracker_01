import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_BASE = 'http://localhost:5001';

export default function UserAuth({ mode }) {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const isLogin = mode === 'login';

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    if (!formData.email || !formData.password || (!isLogin && !formData.name)) {
      setMessage('Please fill in all required fields.');
      setLoading(false);
      return;
    }
    try {
      const url = isLogin ? `${API_BASE}/api/auth/login` : `${API_BASE}/api/auth/register`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || (isLogin ? 'Login failed' : 'Signup failed'));
      if (isLogin) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setMessage('Login successful! Redirecting...');
        if (data.user && data.user.role === 'organizer') {
          navigate('/organizer-dashboard');
        } else {
          navigate('/home');
        }
      } else {
        setMessage('Signup successful! You can now login.');
        navigate('/login');
      }
    } catch (err) {
      setMessage(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-bg">
      <div style={{ background: '#fff', padding: 32, borderRadius: 20, boxShadow: '0 4px 24px rgba(0,0,0,0.08)', width: 350 }}>
        <h2 style={{ color: '#16a085', textAlign: 'center', marginBottom: 24 }}>{isLogin ? 'Login' : 'Sign Up'}</h2>
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div style={{ marginBottom: 16 }}>
              <label>Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #eee', marginTop: 4 }} required />
            </div>
          )}
          <div style={{ marginBottom: 16 }}>
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #eee', marginTop: 4 }} required />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label>Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #eee', marginTop: 4 }} required />
          </div>
          <button type="submit" disabled={loading} style={{ width: '100%', background: '#16a085', color: '#fff', padding: 12, borderRadius: 8, border: 'none', fontWeight: 600, marginBottom: 12 }}>
            {loading ? (isLogin ? 'Logging in...' : 'Signing up...') : (isLogin ? 'Login' : 'Sign Up')}
          </button>
        </form>
        {message && <p style={{ color: '#16a085', textAlign: 'center', marginTop: 8 }}>{message}</p>}
        <p style={{ textAlign: 'center', marginTop: 16 }}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <span style={{ color: '#16a085', cursor: 'pointer', fontWeight: 600 }} onClick={() => navigate(isLogin ? '/signup' : '/login')}>
            {isLogin ? 'Sign up' : 'Login'}
          </span>
        </p>
        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <button style={{ background: '#ff8800', color: '#fff', padding: '10px 24px', borderRadius: 8, border: 'none', fontWeight: 600, cursor: 'pointer' }} onClick={() => navigate('/organizer-login')}>
            Event Organizer
          </button>
        </div>
      </div>
    </div>
  );
}
