import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { patientService } from '../services/api';
import { FaUsers, FaClock, FaCheckCircle, FaTimesCircle, FaCalendarAlt } from 'react-icons/fa';

function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await patientService.getStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Error al cargar estadísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="dashboard-header fade-in">
        <h1 className="dashboard-title">
          Bienvenido, {user?.nombre_completo}
        </h1>
        <p className="dashboard-subtitle">
          Panel de control - Sistema de Gestión de Pacientes IPS ALMA VIDA
        </p>
      </div>

      <div className="stats-grid fade-in">
        <div className="stat-card">
          <div className="stat-value">{stats?.total || 0}</div>
          <div className="stat-label">
            <FaUsers /> Total Pacientes
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-value">{stats?.pendientes || 0}</div>
          <div className="stat-label">
            <FaClock /> Exámenes Pendientes
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-value">{stats?.realizados || 0}</div>
          <div className="stat-label">
            <FaCheckCircle /> Exámenes Realizados
          </div>
        </div>

        <div className="stat-card danger">
          <div className="stat-value">{stats?.cancelados || 0}</div>
          <div className="stat-label">
            <FaTimesCircle /> Exámenes Cancelados
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{stats?.hoy || 0}</div>
          <div className="stat-label">
            <FaCalendarAlt /> Exámenes Hoy
          </div>
        </div>
      </div>

      <div className="card fade-in">
        <div className="card-header">
          <h2 className="card-title">Accesos Rápidos</h2>
        </div>
        <div className="card-body">
          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
            <Link to="/patients" className="btn btn-primary">
              <FaUsers /> Ver Todos los Pacientes
            </Link>
            <Link to="/patients?filter=pendientes" className="btn btn-warning">
              <FaClock /> Exámenes Pendientes
            </Link>
            <Link to="/patients?filter=hoy" className="btn btn-success">
              <FaCalendarAlt /> Exámenes de Hoy
            </Link>
          </div>
        </div>
      </div>

      <div className="card fade-in">
        <div className="card-header">
          <h2 className="card-title">Información del Sistema</h2>
        </div>
        <div className="card-body">
          <p><strong>Usuario:</strong> {user?.nombre_completo}</p>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Rol:</strong> <span className="badge badge-info">{user?.rol}</span></p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
