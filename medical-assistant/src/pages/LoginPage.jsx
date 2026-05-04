import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Activity, Mail, Lock, User as UserIcon } from 'lucide-react';
import './LoginPage.css';

export const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  
  const navigate = useNavigate();
  const location = useLocation();

  const handleAuth = (e) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !name)) return;

    // Simulate login by setting localStorage
    localStorage.setItem('isLoggedIn', 'true');
    
    // Dispatch custom event to notify Navbar
    window.dispatchEvent(new Event('auth-change'));

    // Navigate back to where they came from or home
    const returnTo = location.state?.returnTo || '/';
    navigate(returnTo);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-logo-section">
          <div className="logo-box">
            <Activity size={24} color="#fff" />
          </div>
          <h2>{isLogin ? 'Welcome Back' : 'Create an Account'}</h2>
          <p>{isLogin ? 'Sign in to access your bookings and profile' : 'Join Cure AI to book top doctors instantly'}</p>
        </div>

        <form className="login-form" onSubmit={handleAuth}>
          {!isLogin && (
            <div className="input-group">
              <label>Full Name</label>
              <div className="input-with-icon">
                <UserIcon size={18} color="#94a3b8" />
                <input type="text" placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} required />
              </div>
            </div>
          )}

          <div className="input-group">
            <label>Email Address</label>
            <div className="input-with-icon">
              <Mail size={18} color="#94a3b8" />
              <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="input-with-icon">
              <Lock size={18} color="#94a3b8" />
              <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
          </div>

          {isLogin && <a href="#" className="forgot-password">Forgot Password?</a>}

          <button type="submit" className="auth-submit-btn">
            {isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <div className="auth-toggle">
          <p>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button type="button" onClick={() => setIsLogin(!isLogin)} className="toggle-btn">
              {isLogin ? 'Sign Up' : 'Log In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
