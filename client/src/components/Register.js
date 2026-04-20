import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import "../styles/register.scss";


const Register = () => {
  const history = useHistory();
  const [form, setForm] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (form.password !== form.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }
    fetch("http://localhost:5000/api/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: form.username,
        email: form.email,
        password: form.password
      })
    })
      .then(function(res) {
        return res.json().then(function(data) {
          if (!res.ok) throw new Error(data.error || "Error en el registro");
          setSuccess("Registro exitoso. Ahora puedes iniciar sesión.");
          setTimeout(function() { history.push("/login"); }, 1200);
        });
      })
      .catch(function(err) {
        setError(err.message);
      });
  };

  return (
    <div className="register-container">
      <h2>Registrarse</h2>
      <form onSubmit={handleSubmit} className="register-form">
        <input
          type="text"
          name="username"
          placeholder="Nombre de usuario"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Correo electrónico"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirmar contraseña"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />
        {error && <div className="register-error">{error}</div>}
        {success && <div className="register-success">{success}</div>}
        <button type="submit">Registrarse</button>
      </form>
      <div style={{marginTop: 18, textAlign: 'center'}}>
        <a href="/login" style={{color:'#007bff',textDecoration:'underline',fontWeight:'bold'}}>¿Ya tienes cuenta? Inicia sesión</a>
      </div>
    </div>
  );
};

export default Register;
