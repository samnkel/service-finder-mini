import { useState } from 'react';
import { Link } from 'react-router-dom';

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email || !password) {
      setMessage('Please enter both email and password.');
      return;
    }

    const result = onLogin({ email, password, role });
    setMessage(result.message);
  };

  return (
    <section className="auth-card">
      <h2>🔐 Welcome Back</h2>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Email Address</label>
        <input type="email" placeholder="user@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />

        <label>Password</label>
        <input type="password" placeholder="••••••••••••••" value={password} onChange={(event) => setPassword(event.target.value)} />

        <label>Sign in as</label>
        <select value={role} onChange={(event) => setRole(event.target.value)}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <div className="inline-row">
          <label><input type="checkbox" /> Remember me</label>
          <a href="#">Forgot Password?</a>
        </div>

        <button className="pill primary wide" type="submit">Sign In</button>
      </form>
      {message ? <p className="muted">{message}</p> : null}
      <p className="muted">Don’t have an account? <Link to="/register">Sign Up</Link></p>
    </section>
  );
}

export default LoginPage;
