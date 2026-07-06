import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import SuggestPage from './pages/SuggestPage';
import AdminPage from './pages/AdminPage';
import {
  clearStoredUser,
  getStoredSavedServices,
  getStoredServices,
  getStoredSuggestions,
  getStoredUser,
  getStoredUsers,
  saveStoredSavedServices,
  saveStoredServices,
  saveStoredSuggestions,
  saveStoredUser,
  saveStoredUsers,
} from './lib/appData';

function ProtectedRoute({ children, isAuthenticated }) {
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function App() {
  const location = useLocation();
  const [user, setUser] = useState(getStoredUser());
  const [users, setUsers] = useState(getStoredUsers());
  const [services, setServices] = useState(getStoredServices());
  const [suggestions, setSuggestions] = useState(getStoredSuggestions());
  const [savedServiceIds, setSavedServiceIds] = useState(getStoredSavedServices());
  const isAuthPage = ['/login', '/register'].includes(location.pathname);

  useEffect(() => {
    saveStoredUser(user);
  }, [user]);

  useEffect(() => {
    saveStoredUsers(users);
  }, [users]);

  useEffect(() => {
    saveStoredServices(services);
  }, [services]);

  useEffect(() => {
    saveStoredSuggestions(suggestions);
  }, [suggestions]);

  useEffect(() => {
    saveStoredSavedServices(savedServiceIds);
  }, [savedServiceIds]);

  const isAuthenticated = useMemo(() => Boolean(user), [user]);
  const navItems = useMemo(() => {
    const items = [{ label: 'Home', to: '/' }];
    if (user?.role === 'admin') {
      items.push({ label: 'Admin Dashboard', to: '/admin' });
    } else if (user) {
      items.push({ label: 'Suggest', to: '/suggest' }, { label: 'Dashboard', to: '/dashboard' });
    } else {
      items.push({ label: 'Suggest', to: '/suggest' }, { label: 'Dashboard', to: '/dashboard' });
    }
    return items;
  }, [user]);

  const handleLogin = ({ email, password, role }) => {
    const account = users.find((item) => item.email === email && item.password === password && item.role === role);
    if (!account) {
      return { success: false, message: 'No matching account found for that role.' };
    }

    const nextUser = { id: account.id, name: account.name, email: account.email, role: account.role };
    setUser(nextUser);
    return { success: true, message: 'Signed in successfully.' };
  };

  const handleRegister = ({ name, email, password, role }) => {
    const existing = users.find((item) => item.email === email);
    if (existing) {
      return { success: false, message: 'An account with that email already exists.' };
    }

    const newUser = { id: Date.now(), name, email, password, role };
    setUsers((prev) => [...prev, newUser]);
    const nextUser = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role };
    setUser(nextUser);
    return { success: true, message: 'Account created successfully.' };
  };

  const handleLogout = () => {
    clearStoredUser();
    setUser(null);
  };

  const handleSaveService = (serviceId) => {
    setSavedServiceIds((prev) => (prev.includes(serviceId) ? prev : [...prev, serviceId]));
  };

  const handleSubmitSuggestion = (payload) => {
    const nextSuggestion = {
      id: Date.now(),
      ...payload,
      status: 'pending',
      submittedBy: user?.email || 'anonymous@example.com',
      submittedAt: new Date().toISOString(),
    };

    setSuggestions((prev) => [nextSuggestion, ...prev]);
    return nextSuggestion;
  };

  const handleApproveSuggestion = (id) => {
    setSuggestions((prev) => prev.map((item) => item.id === id ? { ...item, status: 'approved' } : item));
    const suggestion = suggestions.find((item) => item.id === id);
    if (!suggestion) return;

    const newService = {
      id: Date.now(),
      name: suggestion.name,
      type: suggestion.type,
      address: suggestion.address,
      hours: suggestion.hours || 'Hours not listed',
      phone: suggestion.phone || '(555) 000-0000',
      status: 'approved',
    };
    setServices((prev) => [newService, ...prev]);
  };

  const handleRejectSuggestion = (id) => {
    setSuggestions((prev) => prev.map((item) => item.id === id ? { ...item, status: 'rejected' } : item));
  };

  return (
    <div className="app-shell">
      <nav className="topbar">
        <div className="brand">🗺️ Service Finder</div>
        <div className="nav-links">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} className="nav-link">
              {item.label}
            </Link>
          ))}
          {!isAuthPage ? (
            isAuthenticated ? (
              <button className="pill secondary logout-pill" onClick={handleLogout}>Logout</button>
            ) : (
              <>
                <Link to="/login" className="nav-link">Login</Link>
                <Link to="/register" className="nav-link">Register</Link>
              </>
            )
          ) : null}
        </div>
      </nav>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<HomePage user={user} services={services} savedServiceIds={savedServiceIds} onSaveService={handleSaveService} />} />
          <Route path="/login" element={isAuthenticated ? <Navigate to={user?.role === 'admin' ? '/admin' : '/dashboard'} replace /> : <LoginPage onLogin={handleLogin} />} />
          <Route path="/register" element={isAuthenticated ? <Navigate to={user?.role === 'admin' ? '/admin' : '/dashboard'} replace /> : <RegisterPage onRegister={handleRegister} />} />
          <Route path="/dashboard" element={<ProtectedRoute isAuthenticated={isAuthenticated && user?.role !== 'admin'}><DashboardPage user={user} services={services} suggestions={suggestions} savedServiceIds={savedServiceIds} /></ProtectedRoute>} />
          <Route path="/suggest" element={<ProtectedRoute isAuthenticated={isAuthenticated && user?.role !== 'admin'}><SuggestPage onSubmitSuggestion={handleSubmitSuggestion} /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute isAuthenticated={isAuthenticated && user?.role === 'admin'}><AdminPage suggestions={suggestions} onApprove={handleApproveSuggestion} onReject={handleRejectSuggestion} /></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
