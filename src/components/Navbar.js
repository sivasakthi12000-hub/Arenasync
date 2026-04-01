import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

const Navbar = () => {
  const [showSportsDropdown, setShowSportsDropdown] = useState(false);
  const [showManageDropdown, setShowManageDropdown] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-logo">
        <Link to="/" className="logo-link">
          <span className="logo-icon">⚽</span>
          <span className="logo-text">ArenaSync</span>
        </Link>
      </div>

      {/* Center Navigation */}
      <div className="nav-menu">
        <Link to="/" className="nav-item">Home</Link>

        {/* Sports Dropdown */}
        <div
          className="nav-dropdown"
          onMouseEnter={() => setShowSportsDropdown(true)}
          onMouseLeave={() => setShowSportsDropdown(false)}
        >
          <button className="nav-item dropdown-btn">
            Sports
            <span className="dropdown-icon">▼</span>
          </button>
          {showSportsDropdown && (
            <div className="dropdown-menu">
              <Link to="/sports?sport=4" className="dropdown-item">Cricket</Link>
              <Link to="/sports?sport=1" className="dropdown-item">Football</Link>
              <Link to="/sports?sport=2" className="dropdown-item">Basketball</Link>
              <Link to="/sports?sport=5" className="dropdown-item">Kabaddi</Link>
              <Link to="/sports?sport=3" className="dropdown-item">Tennis</Link>
            </div>
          )}
        </div>

        {/* Tournaments */}
        <Link to="/tournaments" className="nav-item">Tournaments</Link>

        {/* Manage Dropdown */}
        <div
          className="nav-dropdown"
          onMouseEnter={() => setShowManageDropdown(true)}
          onMouseLeave={() => setShowManageDropdown(false)}
        >
          <button className="nav-item dropdown-btn">
            Manage
            <span className="dropdown-icon">▼</span>
          </button>
          {showManageDropdown && (
            <div className="dropdown-menu">
              <Link to="/add-tournament" className="dropdown-item">Register Tournament</Link>
              <Link to="/tournaments" className="dropdown-item">View Tournaments</Link>
              <Link to="/tournaments" className="dropdown-item">My Tournaments</Link>
            </div>
          )}
        </div>
      </div>

      {/* Right Side - Auth & CTA */}
      <div className="nav-right">
        <Link to="/add-tournament" className="btn btn-primary">Register Tournament</Link>
        <button className="nav-auth-btn login-btn">Login</button>
        <button className="nav-auth-btn signup-btn">Sign Up</button>
      </div>
    </nav>
  );
};

export default Navbar;
