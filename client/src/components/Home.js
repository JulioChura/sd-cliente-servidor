import React from "react";
import { Link } from "react-router-dom";
import "../styles/home.scss";

const btnStyle = {
  display: 'inline-block',
  margin: '0 10px',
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
const btnHover = '#1976d2';

const Home = props => (
  <div style={{
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f4f6f8',
    fontFamily: 'sans-serif',
    padding: '2rem',
  }}>
    <h1 style={{fontSize:'2.2rem', color:'#222', marginBottom: 18}}>Basic React App</h1>
    {props.name && <p style={{fontSize:'1.1rem', color:'#444', marginBottom: 18}}>Hello, {props.name}!</p>}
    <div style={{marginTop: 10}}>
      <Link
        to="/about-us"
        style={btnStyle}
        onMouseOver={e => e.currentTarget.style.background = btnHover}
        onMouseOut={e => e.currentTarget.style.background = btnStyle.background}
      >About Us</Link>
      <Link
        to="/login"
        style={btnStyle}
        onMouseOver={e => e.currentTarget.style.background = btnHover}
        onMouseOut={e => e.currentTarget.style.background = btnStyle.background}
      >Ir a Login</Link>
    </div>
  </div>
);

export default Home;
