import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import { useUsersData } from '../../hooks/useUsersData';

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { upsertUser } = useUsersData();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '', email: '', gender: '', role: 'user', password: '', confirmPassword: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) { setError('Passwords do not match'); return; }
    try {
      const res = await api.post('/auth/register', {
        fullName: formData.fullName, email: formData.email,
        gender: formData.gender, password: formData.password, role: formData.role
      });
      upsertUser(res.data.user);
      login(res.data.user, res.data.token);
      const role = res.data.user.role;
      if (role === 'admin') navigate('/admin/dashboard');
      else if (role === 'chef') navigate('/chef/dashboard');
      else navigate('/home');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  const inputStyle = {
    width: '100%', padding: '9px 12px',
    border: '1px solid #F0E0BC', borderRadius: '8px',
    fontSize: '13px', fontFamily: 'Nunito, sans-serif',
    outline: 'none', color: '#1A1A1A',  backgroundColor: '#fff'
  };

  const labelStyle = {
    fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', textAlign: 'left',
    color: '#1A1A1A', display: 'block', marginBottom: '4px'
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@700&family=Nunito:wght@400;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { width: 100%; height: 100%; }
      `}</style>

      <div style={{
        width: '100vw', height: '100vh',
        backgroundColor: '#FDF0D5',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'Nunito, sans-serif',
        overflow: 'auto',
      }}>
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '16px',
          padding: '28px 32px',
          width: '100%',
          maxWidth: '420px',
          margin: '16px',
          boxShadow: '0 2px 24px rgba(0,0,0,0.08)',
        }}>

          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '12px' }}>
            <div style={{ fontSize: '24px', marginBottom: '4px' }}>🍜</div>
            <div style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '20px', letterSpacing: '-0.02em' }}>
              <span style={{ color: '#1A1A1A' }}>Flavour</span>
              <span style={{ color: '#C23B22' }}>Nest</span>
            </div>
            <div style={{ fontSize: '9px', letterSpacing: '0.12em', color: '#999', marginTop: '1px' }}>
              RECIPE & CHEF PORTAL
            </div>
            <hr style={{ border: 'none', borderTop: '1px solid #F0E0BC', marginTop: '10px' }} />
          </div>

          {/* Heading */}
          <h1 style={{
            fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '24px',
            color: '#1A1A1A', textAlign: 'center', marginBottom: '2px'
          }}>Create Account</h1>
          <p style={{ textAlign: 'center', color: '#999', fontSize: '12px', marginBottom: '16px' }}>
            Join the FlavourNest community
          </p>

          {error && (
            <div style={{
              backgroundColor: '#fdecea', color: '#C23B22',
              padding: '8px 12px', borderRadius: '8px',
              fontSize: '12px', marginBottom: '10px'
            }}>{error}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '10px' }}>
              <label style={labelStyle}>FULL NAME</label>
              <input name="fullName" type="text" placeholder="John Doe"
                value={formData.fullName} onChange={handleChange} required style={inputStyle} />
            </div>

            <div style={{ marginBottom: '10px' }}>
              <label style={labelStyle}>EMAIL ADDRESS</label>
              <input name="email" type="email" placeholder="your@email.com"
                value={formData.email} onChange={handleChange} required style={inputStyle} />
            </div>

            <div style={{ marginBottom: '10px' }}>
              <label style={labelStyle}>ACCOUNT TYPE</label>
              <select name="role" value={formData.role} onChange={handleChange}
                style={{
                  ...inputStyle,
                  color: formData.role ? '#1A1A1A' : '#aaa', appearance: 'none',
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23888' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center'
                }}>
                <option value="user">User</option>
                <option value="chef">Chef</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div style={{ marginBottom: '10px' }}>
              <label style={labelStyle}>GENDER</label>
              <select name="gender" value={formData.gender} onChange={handleChange}
                style={{
                  ...inputStyle,
                  color: formData.gender ? '#1A1A1A' : '#aaa', appearance: 'none',
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23888' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center'
                }}>
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div style={{ marginBottom: '10px' }}>
              <label style={labelStyle}>PASSWORD</label>
              <div style={{ position: 'relative' }}>
                <input name="password" type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••" value={formData.password} onChange={handleChange} required
                  style={{ ...inputStyle, paddingRight: '38px' }} />
                <span onClick={() => setShowPassword(!showPassword)} style={{
                  position: 'absolute', right: '12px', top: '50%',
                  transform: 'translateY(-50%)', cursor: 'pointer', color: '#aaa', fontSize: '14px'
                }}>{showPassword ? '🙈' : '👁'}</span>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={labelStyle}>CONFIRM PASSWORD</label>
              <div style={{ position: 'relative' }}>
                <input name="confirmPassword" type={showConfirm ? 'text' : 'password'}
                  placeholder="••••••••" value={formData.confirmPassword} onChange={handleChange} required
                  style={{ ...inputStyle, paddingRight: '38px' }} />
                <span onClick={() => setShowConfirm(!showConfirm)} style={{
                  position: 'absolute', right: '12px', top: '50%',
                  transform: 'translateY(-50%)', cursor: 'pointer', color: '#aaa', fontSize: '14px'
                }}>{showConfirm ? '🙈' : '👁'}</span>
              </div>
            </div>

            <button type="submit" style={{
              width: '100%', padding: '11px',
              backgroundColor: '#C23B22', color: '#fff',
              border: 'none', borderRadius: '8px',
              fontSize: '13px', fontWeight: 700, letterSpacing: '0.08em',
              cursor: 'pointer', fontFamily: 'Nunito, sans-serif'
            }}>SIGN UP</button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '12px 0' }}>
            <hr style={{ flex: 1, border: 'none', borderTop: '1px solid #F0E0BC' }} />
            <span style={{ color: '#aaa', fontSize: '11px' }}>OR</span>
            <hr style={{ flex: 1, border: 'none', borderTop: '1px solid #F0E0BC' }} />
          </div>

          <button style={{
            width: '100%', padding: '10px',
            backgroundColor: '#fff', border: '1px solid #F0E0BC',
            borderRadius: '8px', fontSize: '13px', fontWeight: 600,
            cursor: 'pointer', fontFamily: 'Nunito, sans-serif', color: '#1A1A1A',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
          }}>
            <span style={{
              width: '18px', height: '18px', backgroundColor: '#F0E0BC',
              borderRadius: '50%', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '10px', fontWeight: 700
            }}>G</span>
            Sign up with Google
          </button>

          <p style={{ textAlign: 'center', marginTop: '12px', fontSize: '12px', color: '#999' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#3D6B4F', fontWeight: 700, textDecoration: 'none' }}>
              Login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}