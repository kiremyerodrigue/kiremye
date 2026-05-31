import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import api from './api';
import Login from './pages/Login';
import Employees from './pages/Employees';
import Departments from './pages/Departments';
import Salaries from './pages/Salaries';
import Reports from './pages/Reports';
import NavBar from './components/NavBar';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    api.get('/api/auth/me')
      .then((response) => {
        setUser(response.data.user);
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    await api.post('/api/auth/logout');
    setUser(null);
  };

  if (loading) {
    return <div className="min-h-screen bg-slate-50 p-8">Loading...</div>;
  }

  return (
    <BrowserRouter>
      {user && <NavBar onLogout={handleLogout} />}
      <div className="mx-auto max-w-6xl px-4 py-6">
        {message && <div className="mb-4 rounded border border-emerald-500 bg-emerald-50 p-4 text-emerald-800">{message}</div>}
        <Routes>
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="/employees" element={user ? <Employees /> : <Navigate to="/login" replace />} />
          <Route path="/departments" element={user ? <Departments /> : <Navigate to="/login" replace />} />
          <Route path="/salaries" element={user ? <Salaries /> : <Navigate to="/login" replace />} />
          <Route path="/reports" element={user ? <Reports /> : <Navigate to="/login" replace />} />
          <Route path="/" element={user ? <Navigate to="/employees" replace /> : <Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
