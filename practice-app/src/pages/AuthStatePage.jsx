import React, { useEffect, useState } from 'react';

export default function AuthStatePage() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState('');
  const [messages, setMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');

  const checkAuth = async () => {
    const res = await fetch('/api/auth/me', { credentials: 'include' });
    if (res.ok) setUser(await res.json());
    else setUser(null);
  };

  const loadChat = async () => {
    const res = await fetch('/api/chat');
    if (res.ok) setMessages(await res.json());
  };

  useEffect(() => {
    checkAuth();
    loadChat();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, password }),
    });
    if (res.ok) {
      const data = await res.json();
      localStorage.setItem('pw_user', data.username);
      sessionStorage.setItem('pw_session', 'active');
      await checkAuth();
    } else {
      setAuthError('Invalid credentials');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    localStorage.removeItem('pw_user');
    sessionStorage.removeItem('pw_session');
    setUser(null);
  };

  const sendChat = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sender: user?.username || 'Guest', text: chatInput }),
    });
    setChatInput('');
    loadChat();
  };

  return (
    <div>
      <h2>6. Authentication, State & Storage (Q71–Q80)</h2>

      <div id="card-login-roles-cookies-storage" name="card-login-roles-cookies-storage" aria-label="Login, Roles, Cookies & Storage" data-testid="card-login-roles-cookies-storage" className="card">
        <h3>Q71–Q79: Login, Roles, Cookies & Storage</h3>
        {user ? (
          <div data-qa="auth-profile">
            <p className="success-banner">Logged in as <strong>{user.username}</strong> (Role: {user.role})</p>
            <button type="button" className="danger" onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <form id="auth-login-form" onSubmit={handleLogin} style={{ display: 'flex', gap: '0.5rem' }}>
            <input id="auth-username" name="username" aria-label="Auth Username" data-testid="auth-username-input" value={username} onChange={(e) => setUsername(e.target.value)} />
            <input id="auth-password" name="password" aria-label="Auth Password" data-testid="auth-password-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button id="auth-login-btn" name="login" type="submit" aria-label="Login" data-testid="auth-login-btn">Login</button>
          </form>
        )}
        {authError && <p className="error-banner">{authError}</p>}
      </div>

      <div id="card-multi-user-concurrent-chat" name="card-multi-user-concurrent-chat" aria-label="Multi-User Concurrent Chat" data-testid="card-multi-user-concurrent-chat" className="card">
        <h3>Q80: Multi-User Concurrent Chat</h3>
        <ul data-qa="chat-messages">
          {messages.map((m) => (
            <li key={m.id}><strong>{m.sender}:</strong> {m.text}</li>
          ))}
        </ul>
        <form onSubmit={sendChat} style={{ display: 'flex', gap: '0.5rem' }}>
          <input placeholder="Type message..." value={chatInput} onChange={(e) => setChatInput(e.target.value)} />
          <button type="submit">Send</button>
          <button type="button" className="secondary" onClick={loadChat}>Sync</button>
        </form>
      </div>
    </div>
  );
}
