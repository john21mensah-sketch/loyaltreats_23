import React, { useState } from 'react';
import Header from './components/Header';
import Login from './pages/Login';
import Home from './pages/Home';
import { useAuth } from './hooks/useAuth';

export default function App() {
  const { user, login, logout } = useAuth();
  const [showLogin, setShowLogin] = useState(false);

  async function handleLogin(email: string) {
    try {
      await login(email);
      setShowLogin(false);
    } catch (err) {
      alert('Login failed');
    }
  }

  return (
    <div>
      <Header user={user} onLogout={logout} onLogin={() => setShowLogin(true)} />
      <main>
        {user ? <Home user={user} /> : (showLogin ? <Login onLogin={handleLogin} /> : <div style={{ padding: 16 }}>Please login to continue.</div>)}
      </main>
    </div>
  );
}
