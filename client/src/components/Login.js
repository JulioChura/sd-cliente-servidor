import React, { useState } from 'react';
import { useHistory, Link } from 'react-router-dom';
import '../styles/login.scss';



function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const history = useHistory();

  // Redirigir a /welcome si ya está autenticado
  React.useEffect(() => {
    if (localStorage.getItem('token')) {
      window.location.assign('/welcome')
    }
  }, [history]);

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    fetch('http://localhost:5000/api/users/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username: username, password: password })
    })
      .then(function(response) {
        if (!response.ok) throw new Error('Credenciales inválidas');
        return response.json();
      })
      .then(function(data) {
        localStorage.setItem('token', data.token);
        if (onLogin) onLogin(data.user);
        window.location.assign('/welcome');
      })
      .catch(function() {
        setError('Credenciales inválidas');
      });
  }

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Iniciar sesión</h2>
        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={function(e) { setUsername(e.target.value); }}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={function(e) { setPassword(e.target.value); }}
          required
        />
        <button type="submit">Entrar</button>
        <div className="login-links">
          <Link to="/register">¿No tienes cuenta? Regístrate</Link>
        </div>
        {error && <div className="login-error">{error}</div>}
      </form>
    </div>
  );
}

export default Login;
