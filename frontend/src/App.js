import { useState } from 'react';
import './App.css';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function BrandHeader({ eyebrow, title, subtitle }) {
  return (
    <>
      <div className="brand-mark" aria-hidden="true">✦</div>
      <p className="eyebrow">{eyebrow}</p>
      <h1 id="page-title">{title}</h1>
      <p className="subtitle">{subtitle}</p>
    </>
  );
}

function LoginPage({ onForgotPassword }) {
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const handleChange = ({ target }) => {
    const value = target.type === 'checkbox' ? target.checked : target.value;
    setForm((current) => ({ ...current, [target.name]: value }));
    setErrors((current) => ({ ...current, [target.name]: '' }));
    setMessage('');
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.email.trim()) nextErrors.email = 'Email address is required.';
    else if (!emailPattern.test(form.email)) nextErrors.email = 'Enter a valid email address.';
    if (!form.password) nextErrors.password = 'Password is required.';
    else if (form.password.length < 6) nextErrors.password = 'Password must be at least 6 characters.';
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setMessage('Please correct the highlighted fields.');
      return;
    }
    setErrors({});
    setMessage(`Welcome back! ${form.remember ? 'Your session will be remembered.' : ''}`);
  };

  return (
    <AuthShell>
      <BrandHeader
        eyebrow="Your workspace awaits"
        title="Welcome back"
        subtitle="Sign in to continue to your account."
      />
      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <div className="field-group">
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
          {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}
        </div>
        <div className="field-group">
          <div className="label-row">
            <label htmlFor="password">Password</label>
            <button type="button" className="text-link link-button" onClick={onForgotPassword}>Forgot password?</button>
          </div>
          <div className="password-wrap">
            <input id="password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" value={form.password} onChange={handleChange} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'password-error' : undefined} />
            <button type="button" className="password-toggle" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button>
          </div>
          {errors.password && <p className="field-error" id="password-error">{errors.password}</p>}
        </div>
        <label className="remember-row"><input name="remember" type="checkbox" checked={form.remember} onChange={handleChange} /><span>Remember me</span></label>
        <button className="submit-button" type="submit">Sign in</button>
        <p className={`form-message ${Object.keys(errors).length ? 'is-error' : ''}`} role="status">{message}</p>
      </form>
      <p className="signup-prompt">Don't have an account? <a href="#sign-up" className="text-link">Create one</a></p>
    </AuthShell>
  );
}

function ForgotPasswordPage({ onBackToLogin }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Email address is required.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <AuthShell>
      <BrandHeader
        eyebrow="Account recovery"
        title="Forgot password?"
        subtitle="Enter your email and we’ll send you a link to reset your password."
      />
      {sent ? (
        <div className="recovery-success" role="status">
          <p className="success-icon" aria-hidden="true">✓</p>
          <h2>Check your inbox</h2>
          <p>If an account exists for <strong>{email.trim()}</strong>, you’ll receive a password reset link shortly.</p>
          <button type="button" className="submit-button" onClick={onBackToLogin}>Back to sign in</button>
        </div>
      ) : (
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label htmlFor="recovery-email">Email address</label>
            <input id="recovery-email" name="recovery-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => { setEmail(event.target.value); setError(''); }} aria-invalid={Boolean(error)} aria-describedby={error ? 'recovery-email-error' : undefined} />
            {error && <p className="field-error" id="recovery-email-error">{error}</p>}
          </div>
          <button className="submit-button" type="submit">Send reset link</button>
        </form>
      )}
      {!sent && <button type="button" className="back-link" onClick={onBackToLogin}>← Back to sign in</button>}
    </AuthShell>
  );
}

function AuthShell({ children }) {
  return (
    <main className="page-shell">
      <section className="login-card" aria-labelledby="page-title">{children}</section>
      <p className="footer-note">Secure access to your personal workspace</p>
    </main>
  );
}

function App() {
  const [page, setPage] = useState(window.location.hash === '#forgot-password' ? 'forgot' : 'login');

  const navigate = (nextPage) => {
    window.history.replaceState(null, '', nextPage === 'forgot' ? '#forgot-password' : '#login');
    setPage(nextPage);
  };

  return page === 'forgot' ? <ForgotPasswordPage onBackToLogin={() => navigate('login')} /> : <LoginPage onForgotPassword={() => navigate('forgot')} />;
}

export default App;
