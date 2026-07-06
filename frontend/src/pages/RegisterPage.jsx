import { useState } from 'react';
import { Link } from 'react-router-dom';

function RegisterPage({ onRegister }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('user');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      setMessage('All fields are required.');
      return;
    }
    if (password.length < 8) {
      setMessage('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }

    const result = onRegister({ name, email, password, role });
    setMessage(result.message);
  };

  return (
    <section className="auth-card">
      <h2>📝 Create Account</h2>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input type="text" placeholder="John Doe" value={name} onChange={(event) => setName(event.target.value)} />

        <label>Email Address</label>
        <input type="email" placeholder="john@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />

        <label>Password</label>
        <input type="password" placeholder="••••••••••••••" value={password} onChange={(event) => setPassword(event.target.value)} />

        <label>Confirm Password</label>
        <input type="password" placeholder="••••••••••••••" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />

        <label>Register as</label>
        <select value={role} onChange={(event) => setRole(event.target.value)}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <label className="checkbox-row"><input type="checkbox" /> I agree to the terms of service</label>
        <button className="pill primary wide" type="submit">Create Account</button>
      </form>
      {message ? <p className="muted">{message}</p> : null}
      <p className="muted">Already have an account? <Link to="/login">Sign In</Link></p>
    </section>
  );
}

export default RegisterPage;
