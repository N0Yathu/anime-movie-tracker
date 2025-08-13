import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';

import Homepage from './pages/Homepage';
import Login from './pages/Login';
import Register from './pages/Register';
import Search from './pages/Search';
import Profile from './pages/Profile';
import Watchlist from './pages/Watchlist';

const navStyle = {
  display: 'flex',
  gap: '1.5rem',
  padding: '1rem 2rem',
  background: 'linear-gradient(90deg, #1f4037, #99f2c8)', // nice green gradient
  fontFamily: "'Poppins', sans-serif",
  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  position: 'sticky',
  top: 0,
  zIndex: 1000,
};
const linkStyle = {
  color: '#ffffffcc',
  textDecoration: 'none',
  fontWeight: '600',
  fontSize: '1.1rem',
  padding: '0.6rem 1.2rem',
  borderRadius: '8px',
  transition: 'all 0.3s ease',
};

const activeLinkStyle = {
  color: '#0d3b2e',
  backgroundColor: '#ffffff',
  boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
};

const appStyle = {
  minHeight: '100vh',
  background: 'radial-gradient(circle at top left, #d0f0c0, #5c8a3d)', // subtle soft green background
  color: '#264d00',
  padding: '2rem',
  fontFamily: "'Poppins', sans-serif",
};

function App() {
  return (
    <Router>
      <nav style={navStyle}>
        <NavLink to="/" style={linkStyle} end activeStyle={activeLinkStyle}>
          Home
        </NavLink>
        <NavLink to="/login" style={linkStyle} activeStyle={activeLinkStyle}>
          Login
        </NavLink>
        <NavLink to="/register" style={linkStyle} activeStyle={activeLinkStyle}>
          Register
        </NavLink>
        <NavLink to="/search" style={linkStyle} activeStyle={activeLinkStyle}>
          Search
        </NavLink>
        <NavLink to="/watchlist" style={linkStyle} activeStyle={activeLinkStyle}>
          Watchlist
        </NavLink>
        <NavLink to="/profile" style={linkStyle} activeStyle={activeLinkStyle}>
          Profile
        </NavLink>
      </nav>

      <div style={appStyle}>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/search" element={<Search />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;