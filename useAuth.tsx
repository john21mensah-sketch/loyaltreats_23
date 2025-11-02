import { useState } from 'react';
import api from '../services/api';
import type { User } from '../types';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);

  async function login(email: string) {
    const res = await api.post('/auth/login', { email });
    setUser(res.data.user);
    return res.data;
  }

  function logout() {
    setUser(null);
  }

  return { user, login, logout, setUser };
}
