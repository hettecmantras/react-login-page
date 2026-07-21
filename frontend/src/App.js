import { useMemo, useState } from 'react';
import './App.css';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateForm = (values) => {
  const errors = {};

  if (!values.email) {
    errors.email = 'Email is required.';
  } else if (!emailRegex.test(values.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
};

function App() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submissionSummary, setSubmissionSummary] = useState(null);

  const validationErrors = useMemo(() => validateForm(formData), [formData]);
  const isFormValid = Object.keys(validationErrors).length === 0;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched({ email: true, password: true });
    setSubmitted(true);

    if (!isFormValid) {
      setSubmissionSummary(null);
      return;
    }

    const payload = {
      ...formData,
      submittedAt: new Date().toLocaleString(),
    };

    console.log('Login submitted', payload);
    setSubmissionSummary(payload);
    setFormData({ email: '', password: '' });
    setTouched({});
    setSubmitted(false);
  };

  const shouldShowError = (field) => (touched[field] || submitted) && validationErrors[field];

  return (
    <main className="app-shell">
      <div className="form-card" role="region" aria-labelledby="login-title">
        <header>
          <p className="eyebrow">Secure workspace</p>
          <h1 id="login-title">Log in to continue</h1>
          <p className="subtitle">
            This screen validates entries locally and logs successful submissions to the console.
          </p>
        </header>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="email" className="input-label">
            Email
            <input
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className="text-input"
              autoComplete="username"
              required
            />
          </label>
          {shouldShowError('email') && (
            <span className="field-error" role="alert" aria-live="polite">
              {validationErrors.email}
            </span>
          )}

          <label htmlFor="password" className="input-label">
            Password
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className="text-input"
              autoComplete="current-password"
              required
              minLength={6}
            />
          </label>
          {shouldShowError('password') && (
            <span className="field-error" role="alert" aria-live="polite">
              {validationErrors.password}
            </span>
          )}

          <button type="submit" className="submit-button" disabled={!isFormValid}>
            Sign in securely
          </button>
        </form>

        {submissionSummary && (
          <div className="submission-summary" role="status" aria-live="polite">
            <p>
              Submitted <strong>{submissionSummary.submittedAt}</strong>
            </p>
            <p className="summary-note">Email: {submissionSummary.email}</p>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
