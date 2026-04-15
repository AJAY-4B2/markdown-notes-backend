import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../api';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';
import { WandSparkles, ShieldCheck, Layers3, FileSignature } from 'lucide-react';

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const res = await authApi.register(form);
      login(res.data.token, res.data.user);
      toast.success('Account created!');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-shell">
        <section className="auth-hero auth-hero-alt">
          <div className="auth-logo">
            <div className="auth-logo-icon">🗒</div>
            <h1>MarkNotes</h1>
          </div>
          <div className="auth-hero-badge">
            <WandSparkles size={14} />
            New workspace
          </div>
          <h2>Build a calmer writing habit.</h2>
          <p className="subtitle">Create your account and keep notes, tags, and versions in one focused place.</p>
          <div className="auth-feature-list">
            <div className="auth-feature"><ShieldCheck size={15} /> Private account access</div>
            <div className="auth-feature"><Layers3 size={15} /> Structured note organization</div>
            <div className="auth-feature"><FileSignature size={15} /> Markdown from the first draft</div>
          </div>
        </section>

        <div className="auth-card">
          <h2>Create account</h2>
          <p className="subtitle">Start writing notes in Markdown</p>
          {error && <div className="auth-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="johndoe"
                value={form.username}
                onChange={e => setForm({ ...form, username: e.target.value })}
                required
              />
            </div>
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
                placeholder="min. 6 characters"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
            <button className="auth-btn" type="submit" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
