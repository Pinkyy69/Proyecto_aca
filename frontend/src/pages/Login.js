import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUserMd, FaEnvelope, FaLock, FaSignInAlt } from 'react-icons/fa';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('[LOGIN PAGE] Enviando formulario de login...');
      const result = await login(formData.email, formData.password);
      console.log('[LOGIN PAGE] Resultado del login:', result);
      
      if (result.success) {
        console.log('[LOGIN PAGE] Login exitoso, navegando a dashboard...');
        navigate('/dashboard');
      } else {
        console.error('[LOGIN PAGE] Login fallido:', result.message);
        setError(result.message || 'Error al iniciar sesión');
      }
    } catch (err) {
      console.error('[LOGIN PAGE] Excepción en login:', err);
      setError('Error al iniciar sesión. Por favor, intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container fade-in">
        <div className="auth-header">
          <div className="auth-logo">
            <FaUserMd />
          </div>
          <h1 className="auth-title">IPS ALMA VIDA</h1>
          <p className="auth-subtitle">Sistema de Gestión de Pacientes</p>
        </div>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">
              <FaEnvelope /> Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-control"
              placeholder="usuario@ejemplo.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              <FaLock /> Contraseña
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-control"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            style={{ width: '100%' }}
            disabled={loading}
          >
            <FaSignInAlt />
            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className="auth-footer">
          ¿No tienes una cuenta? <Link to="/register">Regístrate aquí</Link>
        </div>

        <div className="alert alert-info" style={{ marginTop: '20px', fontSize: '12px' }}>
          <strong>Credenciales de prueba:</strong><br />
          Email: admin@ipsalmavida.com<br />
          Contraseña: admin123
        </div>
      </div>
    </div>
  );
}

export default Login;
