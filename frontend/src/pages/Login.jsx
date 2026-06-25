import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, AlertCircle, ShieldCheck } from 'lucide-react';
import api from '../api/axios';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/api/admin/auth/login/', {
        username,
        password,
      });

      const { access_token, refresh_token, admin } = response.data;
      
      localStorage.setItem('fanchat_access_token', access_token);
      localStorage.setItem('fanchat_refresh_token', refresh_token);
      localStorage.setItem('fanchat_admin', JSON.stringify(admin));

      navigate('/dashboard');
    } catch (err) {
      if (err.response && err.response.data && err.response.data.non_field_errors) {
        setError(err.response.data.non_field_errors[0]);
      } else {
        setError('Login failed. Please check your credentials and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center relative">
      {/* Dark gradient overlay for the background image */}
      <div className="absolute inset-0 bg-fc-bg/90 backdrop-blur-sm z-0"></div>
      
      <div className="relative z-10 w-full max-w-md p-6">
        <div className="glass-card p-8 relative overflow-hidden">
          {/* Decorative glow effect inside the card */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-fc-primary rounded-full mix-blend-screen filter blur-[50px] opacity-20 pointer-events-none"></div>
          
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-fc-primary to-fc-primary-light rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(124,58,237,0.4)]">
              <ShieldCheck className="text-white w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Fanchat Admin</h2>
            <p className="text-fc-text-muted mt-2 text-sm">Secure Portal Access</p>
          </div>

          {error && (
            <div className="bg-fc-danger/10 border border-fc-danger/30 text-fc-danger p-4 rounded-lg flex items-center gap-3 mb-6 text-sm animate-pulse">
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-fc-text-muted mb-1.5 ml-1">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your admin username"
                className="input-field shadow-inner"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-fc-text-muted mb-1.5 ml-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-field shadow-inner font-mono tracking-widest"
                required
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary w-full py-3 mt-4 text-base tracking-wide" 
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Authenticating...
                </span>
              ) : (
                <>
                  <LogIn size={18} />
                  Secure Sign In
                </>
              )}
            </button>
          </form>
          
          <div className="mt-8 text-center border-t border-fc-border/50 pt-4">
            <p className="text-xs text-fc-text-muted/60">
              © 2026 Fanchat Inc. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
