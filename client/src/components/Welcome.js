import React, { useState } from "react";
import { useHistory, Link } from "react-router-dom";
import "../styles/welcome.scss";

const Welcome = ({ user }) => {
  const history = useHistory();

  const [resetToken, setResetToken] = useState("");
  const [tokenCopied, setTokenCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [tokenMsg, setTokenMsg] = useState("");
  const [tokenError, setTokenError] = useState("");

  function handleGetToken(e) {
    e.preventDefault();
    setTokenMsg("");
    setTokenError("");

    fetch("http://localhost:5000/api/users/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then((result) => {
        if (!result.ok)
          throw new Error(result.data.error || "No se pudo obtener el token");

        setResetToken(result.data.reset_token);
        setTokenMsg("Token generado correctamente.");
        localStorage.setItem("last_reset_token", result.data.reset_token);
      })
      .catch((err) => {
        setTokenError(err.message);
      });
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const handleCopy = () => {
    if (resetToken) {
      navigator.clipboard.writeText(resetToken);
      setTokenCopied(true);
      setTimeout(() => setTokenCopied(false), 1500);
    }
  };

return (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "#f4f6f8",
      fontFamily: "sans-serif",
      padding: "2rem",
    }}
  >
    {/* HEADER */}
    <div style={{ textAlign: "center", marginBottom: "2rem" }}>
      <h1 style={{ marginBottom: "0.5rem" }}>
        ¡Bienvenido{user ? `, ${user.username}` : ""}!
      </h1>
      <p style={{ color: "#666" }}>
        Has iniciado sesión correctamente.
      </p>
      <Link
        to="/about-us"
        style={{
          display: 'inline-block',
          marginTop: '1.2rem',
          padding: '0.55rem 1.3rem',
          background: '#2196f3',
          color: '#fff',
          border: '1px solid #1976d2',
          borderRadius: '5px',
          fontWeight: 'bold',
          fontSize: '1rem',
          textDecoration: 'none',
          transition: 'background 0.18s',
          cursor: 'pointer',
        }}
        onMouseOver={e => e.currentTarget.style.background = '#1976d2'}
        onMouseOut={e => e.currentTarget.style.background = '#2196f3'}
      >
        Ir a About Us
      </Link>
    </div>

    {/* CARD */}
    <div
      style={{
        width: "100%",
        maxWidth: "420px",
        background: "#fff",
        borderRadius: "12px",
        padding: "1.8rem",
        boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
      }}
    >
      <form
        onSubmit={handleGetToken}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.8rem",
        }}
      >
        <label style={{ fontWeight: "bold", textAlign: "center" }}>
          Obtener token de reseteo
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Tu email"
          required
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <button
          type="submit"
          style={{
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            padding: "0.6rem",
            cursor: "pointer",
          }}
        >
          Generar token
        </button>
      </form>

      {tokenMsg && (
        <div style={{ color: "green", textAlign: "center" }}>
          {tokenMsg}
        </div>
      )}

      {tokenError && (
        <div style={{ color: "red", textAlign: "center" }}>
          {tokenError}
        </div>
      )}

      {resetToken && (
        <div style={{ marginTop: "0.5rem" }}>
          <div style={{ fontWeight: "bold", marginBottom: 6 }}>
            Tu token:
          </div>

          <div
            style={{
              display: "flex",
              gap: "8px",
              background: "#f1f3f5",
              padding: "10px",
              borderRadius: "6px",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: "monospace",
                fontSize: "0.9rem",
                wordBreak: "break-all",
                flex: 1,
              }}
            >
              {resetToken}
            </span>

            <button
              onClick={handleCopy}
              style={{
                background: "#007bff",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                padding: "0.3rem 0.6rem",
                cursor: "pointer",
              }}
            >
              Copiar
            </button>
          </div>

          {tokenCopied && (
            <div style={{ color: "green", marginTop: 6 }}>
              ¡Copiado!
            </div>
          )}

          <div style={{ fontSize: "0.85rem", color: "#777", marginTop: 6 }}>
            Usa este token para cambiar tu contraseña.
          </div>
        </div>
      )}
    </div>

    {/* ACCIONES ABAJO */}
    <div
      style={{
        marginTop: "2rem",
        display: "flex",
        gap: "1rem",
      }}
    >
      <button
        onClick={handleLogout}
        style={{
          background: "#d32f2f",
          color: "#fff",
          border: "none",
          padding: "0.6rem 1rem",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Cerrar sesión
      </button>

      <a
        href="/reset-password"
        style={{
          color: "#007bff",
          fontWeight: "bold",
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
        }}
      >
        Cambiar contraseña
      </a>
    </div>
  </div>
)};
export default Welcome