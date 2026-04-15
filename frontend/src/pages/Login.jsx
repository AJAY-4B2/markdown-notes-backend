import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../api';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';
import { MoonStar, Sparkles, CheckCircle2, PenTool } from 'lucide-react';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await authApi.login(form);
      login(res.data.token, res.data.user);
      toast.success('Welcome back!');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-shell">
        <section className="auth-hero">
          <div className="auth-logo">
            <div className="auth-logo-icon">🗒</div>
            <h1>MarkNotes</h1>
          </div>
          <div className="auth-hero-badge">
            <MoonStar size={14} />
            Fresh interface
          </div>
          <h2>Quiet, modern note-taking.</h2>
          <p className="subtitle">A cleaner workspace for Markdown writing, tag management, and version history.</p>
          <div className="auth-feature-list">
            <div className="auth-feature"><Sparkles size={15} /> Softer colors and glass panels</div>
            <div className="auth-feature"><CheckCircle2 size={15} /> Auto-save with live preview</div>
            <div className="auth-feature"><PenTool size={15} /> Fast editing across devices</div>
          </div>
        </section>

        <div className="auth-card">
          <h2>Welcome back</h2>
          <p className="subtitle">Sign in to your notes</p>
          {error && <div className="auth-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
            <button className="auth-btn" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          <p className="auth-switch">
            No account? <Link to="/register">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
