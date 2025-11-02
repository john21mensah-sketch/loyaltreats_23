import React, { useState } from 'react';

export default function Login({ onLogin }: { onLogin: (email: string) => Promise<void> }) {
  const [email, setEmail] = useState('');
  return (
    <div style={{ padding: 16 }}>
      <h2>Login</h2>
      <input placeholder="email" value={email} onChange={e => setEmail(e.target.value)} />
      <button onClick={() => onLogin(email)} style={{ marginLeft: 8 }}>Login</button>
    </div>
  );
}
