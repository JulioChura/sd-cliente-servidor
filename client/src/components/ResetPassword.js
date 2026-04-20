import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';

function ResetPassword() {
  const [email, setEmail] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const history = useHistory();

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setMsg('');
    fetch('http://localhost:5000/api/users/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, new_password: newPassword, reset_token: resetToken })
    })
      .then(function(res) { return res.json().then(function(data) { return { ok: res.ok, data }; }); })
      .then(function(result) {
        if (!result.ok) throw new Error(result.data.error || 'Error al restablecer la contraseña');
        setMsg(result.data.message);
      })
      .catch(function(err) {
        setError(err.message);
      });
  }

  return (
    <div style={{maxWidth: 400, margin: '2rem auto', padding: 24, border: '1px solid #eee', borderRadius: 8, position: 'relative'}}>
      <div style={{position: 'absolute', top: 16, left: 16, display: 'flex', alignItems: 'center', cursor: 'pointer'}} onClick={() => history.push('/welcome')}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#007bff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: 6}}>
          <polyline points="15 18 9 12 15 6" />
        </svg>
        <span style={{color:'#007bff', fontWeight:'bold', fontSize:'1.05em'}}>Volver</span>
      </div>
      <form onSubmit={handleSubmit} style={{marginTop: 32}}>
        <h2>Restablecer contraseña</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{width: '100%', marginBottom: 12, padding: 8}}
        />
        <input
          type="text"
          placeholder="Token de reseteo"
          value={resetToken}
          onChange={e => setResetToken(e.target.value)}
          required
          style={{width: '100%', marginBottom: 12, padding: 8}}
        />
        <input
          type="password"
          placeholder="Nueva contraseña"
          value={newPassword}
          onChange={e => setNewPassword(e.target.value)}
          required
          style={{width: '100%', marginBottom: 12, padding: 8}}
        />
        <button type="submit" style={{width: '100%', padding: 10, background: '#007bff', color: '#fff', border: 'none', borderRadius: 4}}>Restablecer</button>
        {msg && <div style={{color:'green', marginTop: 12}}>{msg}</div>}
        {error && <div style={{color:'red', marginTop: 12}}>{error}</div>}
      </form>
    </div>
  );
}

export default ResetPassword;
