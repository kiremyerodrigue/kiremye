import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      await api.post('/api/auth/login', { username, password });
      const response = await api.get('/api/auth/me');
      onLogin(response.data.user);
      navigate('/employees');
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-xl bg-white p-8 shadow-xl">
      <h1 className="mb-6 text-3xl font-semibold text-slate-900">EPMS Login</h1>
      {error && <div className="mb-4 rounded border border-red-300 bg-red-50 px-4 py-3 text-red-700">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Username</span>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 focus:border-slate-500 focus:outline-none"
            type="text"
            autoComplete="username"
            required
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Password</span>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-3 py-2 focus:border-slate-500 focus:outline-none"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>
        <button className="w-full rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700" type="submit">Sign in</button>
      </form>
      <p className="mt-4 text-sm text-slate-600">Default credentials: <strong>admin/admin123</strong></p>
    </div>
  );
}
