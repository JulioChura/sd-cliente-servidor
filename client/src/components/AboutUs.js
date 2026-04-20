import React from "react";
import { Link } from "react-router-dom";
import Axios from "@/apiClient/Axios";

// Example stateful component
export default class AboutUs extends React.Component {
  state = { isLoading: true };

  componentDidMount() {
    // Example API request
    Axios.get("/foo")
      .then(response =>
        this.setState({
          response: response.records[0]
            ? response.records[0].string_field
            : "No Response Data",
        })
      )
      .catch(() => {
        this.setState({
          response: "Something went wrong. Please try again later.",
        });
      })
      .finally(() => {
        this.setState({
          isLoading: false,
        });
      });
  }

  renderFetchedData() {
    return this.state.isLoading ? (
      <p>Loading...</p>
    ) : (
      <p>Data fetched from API: {this.state.response}</p>
    );
  }

  render() {
    // Estilos nativos para los botones
    const navBtn = {
      display: 'inline-block',
      margin: '0 8px',
      padding: '0.5rem 1.2rem',
      background: '#2196f3',
      color: '#fff',
      border: '1px solid #1976d2',
      borderRadius: '5px',
      fontWeight: 'bold',
      fontSize: '1rem',
      textDecoration: 'none',
      transition: 'background 0.18s',
      cursor: 'pointer',
    };
    const navBtnHover = '#1976d2';
    return (
      <div style={{ maxWidth: 700, margin: '40px auto', padding: 24, background: '#f7fafd', borderRadius: 12, boxShadow: '0 2px 12px rgba(33,150,243,0.07)' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <h1 style={{ color:'#2b2d42', fontWeight:'bold', fontSize:'2.3rem', marginBottom: 12 }}>¡Bienvenido a mi aplicación!</h1>
          <p style={{ color:'#495057', fontSize:'1.15rem', marginBottom: 8 }}>Esta es una app de ejemplo usando React, rutas protegidas y peticiones a API.</p>
          <hr style={{borderTop:'2px solid #8ecae6', width:'60%', margin:'18px auto'}} />
          <p style={{fontSize:'1.08rem', color:'#495057'}}>Explora las funcionalidades, navega por las rutas privadas y públicas, y disfruta de una experiencia moderna.</p>
        </div>
        <div style={{display:'flex', flexDirection:'column', alignItems:'center', gap:16}}>
          {this.renderFetchedData()}
          <div style={{display:'flex', gap:12, marginTop:12}}>
            <Link
              to="/"
              style={navBtn}
              onMouseOver={e => e.currentTarget.style.background = navBtnHover}
              onMouseOut={e => e.currentTarget.style.background = navBtn.background}
            >Ir al Home</Link>
            <Link
              to="/welcome"
              style={navBtn}
              onMouseOver={e => e.currentTarget.style.background = navBtnHover}
              onMouseOut={e => e.currentTarget.style.background = navBtn.background}
            >Ir a Welcome</Link>
            <Link
              to="/login"
              style={navBtn}
              onMouseOver={e => e.currentTarget.style.background = navBtnHover}
              onMouseOut={e => e.currentTarget.style.background = navBtn.background}
            >Ir a Login</Link>
          </div>
        </div>
      </div>
    );
  }
}
