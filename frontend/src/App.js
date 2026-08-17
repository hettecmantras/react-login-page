import { useState } from 'react';
import './App.css';

function App() {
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
    if (!form.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.password) {
      nextErrors.password = 'Password is required.';
    } else if (form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setMessage('Please correct the highlighted fields.');
      return;
    }
    setErrors({});
    setMessage(`Welcome back! ${form.remember ? 'Your session will be remembered.' : ''}`);
  };

  return (
    <main className="page-shell">
      <section className="login-card" aria-labelledby="login-title">
        <div className="brand-mark" aria-hidden="true">✦</div>
        <p className="eyebrow">Your workspace awaits</p>
        <h1 id="login-title">Welcome back</h1>
        <p className="subtitle">Sign in to continue to your account.</p>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}
          </div>

          <div className="field-group">
            <div className="label-row">
              <label htmlFor="password">Password</label>
              <a href="#forgot-password" className="text-link">Forgot password?</a>
            </div>
            <div className="password-wrap">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'password-error' : undefined}
              />
              <button
                className="password-toggle"
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && <p className="field-error" id="password-error">{errors.password}</p>}
          </div>

          <label className="remember-row">
            <input name="remember" type="checkbox" checked={form.remember} onChange={handleChange} />
            <span>Remember me</span>
          </label>

          <button className="submit-button" type="submit">Sign in</button>
          <p className={`form-message ${errors.email || errors.password ? 'is-error' : ''}`} role="status">{message}</p>
        </form>

        <p className="signup-prompt">Don&apos;t have an account? <a href="#sign-up" className="text-link">Create one</a></p>
      </section>
      <p className="footer-note">Secure access to your personal workspace</p>
    </main>
  );
}

export default App;
