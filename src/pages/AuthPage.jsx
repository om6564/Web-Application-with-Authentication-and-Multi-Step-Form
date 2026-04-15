import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, UserPlus, ShieldCheck } from 'lucide-react';

const AuthPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    name: '', email: '', password: '', confirmPassword: '', terms: false
  });
  const [loginError, setLoginError] = useState('');
  const [registerError, setRegisterError] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginForm.email || !loginForm.password) {
      setLoginError('All fields are required');
      return;
    }
    // Simulate login
    login(loginForm.email);
    navigate('/services');
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setRegisterError('');
    if (!registerForm.name || !registerForm.email || !registerForm.password || !registerForm.confirmPassword) {
      setRegisterError('All fields are required');
      return;
    }
    if (registerForm.password !== registerForm.confirmPassword) {
      setRegisterError('Passwords do not match');
      return;
    }
    if (!registerForm.terms) {
      setRegisterError('You must agree to the terms');
      return;
    }
    
    // Simulate registration by automatically logging in
    login(registerForm.email);
    navigate('/services');
  };

  return (
    <div className="page-container" style={{ maxWidth: '600px', padding: '2rem 1rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <ShieldCheck size={64} color="var(--accent-primary)" style={{ marginBottom: '1rem' }} />
        <h1>Welcome Portal</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Secure login and application processing</p>
      </div>

      <div style={{ width: '100%', margin: '0 auto' }}>
        {isLogin ? (
          /* Login Section */
          <div className="glass-panel fade-in">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <LogIn size={24} color="var(--accent-primary)" /> Login
            </h2>
            <form onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-input" placeholder="john@example.com"
                  value={loginForm.email} onChange={e => setLoginForm({...loginForm, email: e.target.value})} />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input type="password" className="form-input" placeholder="••••••••"
                  value={loginForm.password} onChange={e => setLoginForm({...loginForm, password: e.target.value})} />
              </div>

              {loginError && <p className="error-text mb-4">{loginError}</p>}

              <button type="submit" className="btn btn-primary" style={{ marginBottom: '1.5rem' }}>Sign In</button>
            </form>
            
            <div style={{ textAlign: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                New user?{' '}
                <span 
                  onClick={() => setIsLogin(false)} 
                  style={{ color: 'var(--accent-primary)', cursor: 'pointer', fontWeight: '600' }}
                >
                  Register here
                </span>
              </p>
            </div>
          </div>
        ) : (
          /* Register Section */
          <div className="glass-panel fade-in">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <UserPlus size={24} color="var(--accent-primary)" /> Register
            </h2>
            <form onSubmit={handleRegisterSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-input" placeholder="John Doe" 
                  value={registerForm.name} onChange={e => setRegisterForm({...registerForm, name: e.target.value})} />
              </div>
              
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-input" placeholder="john@example.com" 
                  value={registerForm.email} onChange={e => setRegisterForm({...registerForm, email: e.target.value})} />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input type="password" className="form-input" placeholder="••••••••" 
                  value={registerForm.password} onChange={e => setRegisterForm({...registerForm, password: e.target.value})} />
              </div>

              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <input type="password" className="form-input" placeholder="••••••••" 
                  value={registerForm.confirmPassword} onChange={e => setRegisterForm({...registerForm, confirmPassword: e.target.value})} />
              </div>

              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={registerForm.terms} 
                    onChange={e => setRegisterForm({...registerForm, terms: e.target.checked})} />
                  <span className="form-label" style={{ margin: 0 }}>I agree to the Terms and Conditions</span>
                </label>
              </div>

              <div className="form-group">
                <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', border: '1px dashed var(--border-color)', borderRadius: '8px', textAlign: 'center', width: '100%' }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>[ reCAPTCHA Mock ]</span>
                </div>
              </div>

              {registerError && <p className="error-text mb-4">{registerError}</p>}

              <button type="submit" className="btn btn-primary" style={{ marginBottom: '1.5rem' }}>Create Account</button>
            </form>
            
            <div style={{ textAlign: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Already have an account?{' '}
                <span 
                  onClick={() => setIsLogin(true)} 
                  style={{ color: 'var(--accent-primary)', cursor: 'pointer', fontWeight: '600' }}
                >
                  Login here
                </span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
