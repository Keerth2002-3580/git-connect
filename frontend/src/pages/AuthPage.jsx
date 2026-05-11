import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { Mail, Lock, User, Briefcase, GraduationCap } from 'lucide-react';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('student');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    full_name: '',
    university_id: '',
    nic: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const action = isLogin ? 'login' : 'register';
    try {
      const response = await axios.post(`http://localhost/backend/api/auth.php?action=${action}`, formData);
      alert(response.data.message);
      // Handle login success (save to context/localStorage)
    } catch (err) {
      alert(err.response?.data?.error || 'Something went wrong');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
      <Navbar />
      <div className="container" style={{ paddingTop: '10rem', display: 'flex', justifyContent: 'center' }}>
        <div className="glass animate-fade-in" style={{ width: '100%', maxWidth: '450px', padding: '3rem', borderRadius: '2rem' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '1rem' }}>
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
            {isLogin ? 'Sign in to access your dashboard' : 'Join the GigConnect community'}
          </p>

          {!isLogin && (
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
              <button 
                onClick={() => setRole('student')}
                style={{ flex: 1, padding: '1rem', borderRadius: '1rem', border: '1px solid var(--border)', background: role === 'student' ? 'var(--primary)' : 'white', color: role === 'student' ? 'white' : 'var(--text-main)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
              >
                <GraduationCap />
                <span>Student</span>
              </button>
              <button 
                onClick={() => setRole('client')}
                style={{ flex: 1, padding: '1rem', borderRadius: '1rem', border: '1px solid var(--border)', background: role === 'client' ? 'var(--primary)' : 'white', color: role === 'client' ? 'white' : 'var(--text-main)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
              >
                <Briefcase />
                <span>Client</span>
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {!isLogin && (
              <div className="input-group">
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Full Name</label>
                <div style={{ position: 'relative' }}>
                  <User style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', width: '1.25rem', color: 'var(--text-muted)' }} />
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 3rem', borderRadius: '0.75rem', border: '1px solid var(--border)' }}
                    onChange={e => setFormData({...formData, full_name: e.target.value})}
                  />
                </div>
              </div>
            )}

            <div className="input-group">
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', width: '1.25rem', color: 'var(--text-muted)' }} />
                <input 
                  type="email" 
                  placeholder="name@university.edu" 
                  style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 3rem', borderRadius: '0.75rem', border: '1px solid var(--border)' }}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="input-group">
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', width: '1.25rem', color: 'var(--text-muted)' }} />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  style={{ width: '100%', padding: '0.875rem 1rem 0.875rem 3rem', borderRadius: '0.75rem', border: '1px solid var(--border)' }}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            {!isLogin && role === 'student' && (
              <div className="input-group">
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>University ID</label>
                <input 
                  type="text" 
                  placeholder="UWU/CST/..." 
                  style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: '0.75rem', border: '1px solid var(--border)' }}
                  onChange={e => setFormData({...formData, university_id: e.target.value})}
                />
              </div>
            )}

            {!isLogin && role === 'client' && (
              <div className="input-group">
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>NIC Number</label>
                <input 
                  type="text" 
                  placeholder="1990..." 
                  style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: '0.75rem', border: '1px solid var(--border)' }}
                  onChange={e => setFormData({...formData, nic: e.target.value})}
                />
              </div>
            )}

            <button type="submit" className="btn-primary" style={{ marginTop: '1rem', padding: '1rem' }}>
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              style={{ background: 'none', color: 'var(--accent)', fontWeight: 600, padding: 0 }}
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
