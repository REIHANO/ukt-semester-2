import React, { useState } from 'react';
import { supabase } from './supabase';

export default function Register({ setPage }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
      alert('Register gagal: ' + error.message);
      setLoading(false);
      return;
    }

    if (data.user) {
      await supabase.from('profiles').insert([{ id: data.user.id, role: 'kasir' }]);
      alert('Berhasil! Silahkan Login.');
      setPage('login');
    }
    setLoading(false);
  };

  return (
    <div className="auth-main-container">
      <div className="auth-split-card">
        
        {/* KOLOM KIRI: WELCOME */}
        <div className="left-welcome-panel">
          <div className="logo-container">🏺 Ceramix Vibe.</div>
          <h1>Welcome!</h1>
          <p>Sudah siap mengelola gerabah estetikmu hari ini?</p>
          <button className="btn-ghost-pastel" onClick={() => setPage('login')}>
            SIGN IN
          </button>
        </div>

        {/* KOLOM KANAN: FORM REGISTRASI */}
        <div className="right-form-panel">
          <h2>Create Account</h2>
          <p style={{color: '#888', fontSize: '0.8rem', marginBottom: '20px'}}>Use your email for registration</p>
          
          <div className="input-field-group">
            <form onSubmit={handleRegister}>
              <div className="input-with-icon">
                <span className="input-icon">✉️</span>
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  required 
                />
              </div>

              <div className="input-with-icon">
                <span className="input-icon">🔒</span>
                <input 
                  type="password" 
                  placeholder="Create Password" 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  required 
                />
              </div>

              <button type="submit" className="btn-auth-full btn-sign-up" disabled={loading}>
                {loading ? 'Processing...' : 'SIGN UP'}
              </button>
            </form>
          </div>

          <div className="footer-switch-link">
            Sudah punya akun? <span className="switch-action" onClick={() => setPage('login')}>Login di sini</span>
          </div>
        </div>

      </div>
    </div>
  );
}