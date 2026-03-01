import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUserMd, FaUsers, FaChartBar, FaSignOutAlt, FaUser } from 'react-icons/fa';
import './Navbar.css';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div className="navbar-brand">
          <FaUserMd className="navbar-logo" />
          <span>IPS ALMA VIDA</span>
        </div>

        <div className="navbar-menu">
          <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`}>
            <FaChartBar />
            <span>Dashboard</span>
          </Link>
          <Link to="/patients" className={`nav-link ${isActive('/patients')}`}>
            <FaUsers />
            <span>Pacientes</span>
          </Link>
        </div>

        <div className="navbar-user">
          <div className="user-info">
            <FaUser />
            <span className="user-name">{user?.nombre_completo}</span>
            <span className="user-role">{user?.rol}</span>
          </div>
          <button onClick={handleLogout} className="btn-logout" title="Cerrar sesión">
            <FaSignOutAlt />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
