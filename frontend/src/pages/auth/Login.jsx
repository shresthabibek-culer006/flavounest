import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import { useUsersData } from '../../hooks/useUsersData';

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const { upsertUser, users } = useUsersData();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(location.state?.message || '');

  useEffect(() => {
    if (location.state?.message) {
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const existing = users.find((item) => item.email.toLowerCase() === formData.email.toLowerCase());
      if (existing?.status === 'banned') {
        setError('This account has been banned by admin');
        return;
      }
      const res = await api.post('/auth/login', formData);
      upsertUser(res.data.user);
      login(res.data.user, res.data.token);
      const role = res.data.user.role;
      if (role === 'admin') navigate('/admin/dashboard');
      else if (role === 'chef') navigate('/chef/dashboard');
      else navigate('/home');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@700&family=Nunito:wght@400;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { width: 100%; height: 100%; }
      `}</style>

      <div style={{
        width: '100vw', minHeight: '100vh',
        backgroundColor: '#FDF0D5',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'Nunito, sans-serif',
        padding: '24px 16px',
      }}>
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '16px',
          padding: '40px 36px',
          width: '100%',
          maxWidth: '440px',
          boxShadow: '0 2px 24px rgba(0,0,0,0.08)',
        }}>

          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ fontSize: '28px', marginBottom: '6px' }}>🍜</div>
            <div style={{
              fontFamily: 'Fraunces, serif', fontWeight: 700,
              fontSize: '18px', letterSpacing: '0.1em', color: '#1A1A1A'
            }}>
              FLAVOURNEST
            </div>
            <div style={{ fontSize: '10px', letterSpacing: '0.12em', color: '#999', marginTop: '2px' }}>
              RECIPE & CHEF PORTAL
            </div>
            <hr style={{ border: 'none', borderTop: '1px solid #F0E0BC', marginTop: '14px' }} />
          </div>

          {/* Heading */}
          <h1 style={{
            fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '28px',
            color: '#1A1A1A', textAlign: 'center', marginBottom: '4px'
          }}>Welcome Back</h1>
          <p style={{ textAlign: 'center', color: '#999', fontSize: '13px', marginBottom: '28px' }}>
            Sign in to your account
          </p>
          <p style={{ textAlign: 'center', color: '#777', fontSize: '12px', marginBottom: '16px' }}>
            Supports <strong>User</strong>, <strong>Chef</strong>, and <strong>Admin</strong> accounts
          </p>

          {success && (
            <div style={{
              backgroundColor: '#e9f7ef', color: '#3D6B4F',
              padding: '10px 14px', borderRadius: '8px',
              fontSize: '13px', marginBottom: '14px'
            }}>
              {success}
            </div>
          )}

          {error && (
            <div style={{
              backgroundColor: '#fdecea', color: '#C23B22',
              padding: '10px 14px', borderRadius: '8px',
              fontSize: '13px', marginBottom: '14px'
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div style={{ marginBottom: '14px' }}>
              <label style={{
                fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em',
                color: '#1A1A1A', display: 'block', textAlign: 'left',marginBottom: '5px'
              }}>
                EMAIL ADDRESS
              </label>
              <input
                name="email" type="email" placeholder="your@email.com"
                value={formData.email} onChange={handleChange} required
                style={{
                  width: '100%', padding: '11px 14px',
                  border: '1px solid #F0E0BC', borderRadius: '8px',
                  fontSize: '14px', fontFamily: 'Nunito, sans-serif',
                  outline: 'none', color: '#1A1A1A', backgroundColor: '#fff'
                }}
              />
            </div>

            {/* Password */}
            <div style={{ marginBottom: '8px' }}>
              <label style={{
                fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em',
                color: '#1A1A1A', display: 'block', textAlign: 'left',marginBottom: '5px'
              }}>
                PASSWORD
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  name="password" type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••" value={formData.password} onChange={handleChange} required
                  style={{
                    width: '100%', padding: '11px 42px 11px 14px',
                    border: '1px solid #F0E0BC', borderRadius: '8px',
                    fontSize: '14px', fontFamily: 'Nunito, sans-serif',
                    outline: 'none', color: '#1A1A1A', backgroundColor: '#fff'
                  }}
                />
                <span onClick={() => setShowPassword(!showPassword)} style={{
                  position: 'absolute', right: '14px', top: '50%', 
                  transform: 'translateY(-50%)', cursor: 'pointer',
                  color: '#aaa', fontSize: '15px'
                }}>
                  {showPassword ? '🙈' : '👁'}
                </span>
              </div>
            </div>

            {/* Forgot Password */}
            <div style={{ textAlign: 'right', marginBottom: '20px' }}>
              <span style={{
                color: '#8f8170', fontSize: '13px',
                fontWeight: 600
              }}>
                Use your email and password to continue
              </span>
            </div>

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <hr style={{ flex: 1, border: 'none', borderTop: '1px solid #F0E0BC' }} />
              <span style={{ color: '#aaa', fontSize: '12px' }}>OR</span>
              <hr style={{ flex: 1, border: 'none', borderTop: '1px solid #F0E0BC' }} />
            </div>

            {/* Login Button */}
            <button type="submit" style={{
              width: '100%', padding: '13px',
              backgroundColor: '#C23B22', color: '#fff',
              border: 'none', borderRadius: '8px',
              fontSize: '14px', fontWeight: 700, letterSpacing: '0.08em',
              cursor: 'pointer', fontFamily: 'Nunito, sans-serif',
              marginBottom: '12px'
            }}>
              LOGIN
            </button>
          </form>

          {/* Google Button */}
          <button style={{
            width: '100%', padding: '12px',
            backgroundColor: '#fff', border: '1px solid #F0E0BC',
            borderRadius: '8px', fontSize: '14px', fontWeight: 600,
            cursor: 'pointer', fontFamily: 'Nunito, sans-serif', color: '#1A1A1A',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
          }}>
            <span style={{
              width: '20px', height: '20px', backgroundColor: '#F0E0BC',
              borderRadius: '50%', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '11px', fontWeight: 700
            }}>G</span>
            Sign in with Google
          </button>

          {/* Register Link */}
          <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: '#999' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#3D6B4F', fontWeight: 700, textDecoration: 'none' }}>
              Sign Up
            </Link>
          </p>

        </div>
      </div>
    </>
  );
}