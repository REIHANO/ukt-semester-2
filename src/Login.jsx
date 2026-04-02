import React, { useState } from 'react';
import { supabase } from './supabase';

export default function Login({ setPage, setUser, setRole }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      alert('Login gagal: ' + error.message);
      setLoading(false);
    } else {
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .single();

      setUser(data.user);
      setRole(profile?.role || 'kasir'); 
      setPage('dashboard');
    }
  };

  const IconPlaceholder = ({ text }) => <div className="input-icon" style={{fontSize: '0.8rem', opacity: 0.6}}>{text}</div>;

  return (
    <div className="auth-main-container">
      <div className="auth-split-card" style={{ flexDirection: 'row-reverse' }}>
        
        {/* KOLOM KANAN (WELCOME PANEL - Kini di kanan untuk variasi) */}
        <div className="left-welcome-panel" style={{ backgroundColor: 'var(--main-pastel-teal)' }}>
          <div className="logo-container" style={{ left: 'auto', right: '40px' }}>
             Ceramix Vibe. 🏺
          </div>

          <h1>Hello, Bestie!</h1>
          <p>Lanjutin kelola gerabah estetik kamu sekarang yuk.</p>
          <button className="btn-ghost-pastel" onClick={() => setPage('register')}>
            SIGN UP
          </button>
        </div>

        {/* KOLOM KIRI (FORM PANEL) */}
        <div className="right-form-panel">
          <h2>Sign In</h2>

          <div className="input-field-group">
            <form onSubmit={handleLogin}>
              <div className="input-with-icon">
                <IconPlaceholder text="✉️" />
                <input 
                  type="email" 
                  placeholder="Email Registered" 
                  onChange={e => setEmail(e.target.value)} 
                  required 
                />
              </div>

              <div className="input-with-icon">
                <IconPlaceholder text="🔒" />
                <input 
                  type="password" 
                  placeholder="Password" 
                  onChange={e => setPassword(e.target.value)} 
                  required 
                />
              </div>

              <button 
                type="submit" 
                className="btn-auth-full" 
                style={{ backgroundColor: 'var(--accent-purple-pastel)', marginTop: '30px', color: 'var(--text-dark)' }}
                disabled={loading}
              >
                {loading ? 'Wait a minute...' : 'Gas Login!'}
              </button>
            </form>
          </div>

          <div className="footer-switch-link">
            Baru di sini? <span className="switch-action" onClick={() => setPage('register')}>Bikin Akun</span>
          </div>

        </div>

      </div>
    </div>
  );
}