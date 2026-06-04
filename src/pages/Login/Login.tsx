import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Login.module.scss';

const LendsqrLogo: React.FC = () => (
  <img src="/logo.svg" alt="Lendsqr Logo" />
);

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) { setError('Email is required'); return; }
    if (!password.trim()) { setError('Password is required'); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('Please enter a valid email'); return; }

    setLoading(true);
    // Simulate API call
    await new Promise((res) => setTimeout(res, 800));
    setLoading(false);
    navigate('/dashboard');
  };

  return (
    <main className={styles.login}>
      <div className={styles.login__left}>
        <div className={styles.login__logo}>
          <LendsqrLogo />
        </div>
        <div className={styles.login__art}>
          <img src="/login_bg.png" alt="Lendsqr illustration" />
        </div>
      </div>

      <div className={styles.login__right}>
        <div className={styles.login__formBox}>
          <h1 className={styles.login__heading}>Welcome!</h1>
          <p className={styles.login__subtext}>Enter details to login.</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.login__formGroup}>
              <input
                className={styles.login__input}
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
                autoComplete="email"
              />
            </div>

            <div className={styles.login__formGroup}>
              <input
                className={styles.login__input}
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-label="Password"
                autoComplete="current-password"
              />
              <button
                type="button"
                className={styles.login__showBtn}
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'HIDE' : 'SHOW'}
              </button>
            </div>

            {error && <p className={styles.login__error} role="alert">{error}</p>}

            <a href="#" className={styles.login__forgot} onClick={(e) => e.preventDefault()}>
              FORGOT PASSWORD?
            </a>

            <button
              type="submit"
              className={styles.login__submit}
              disabled={loading}
            >
              {loading ? 'LOGGING IN...' : 'LOG IN'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default Login;
