import React, { useState, useEffect } from 'react';
import { patientService, examService, companyService } from '../services/api';
import PatientForm from '../components/PatientForm';
import { FaPlus, FaEdit, FaTrash, FaSearch, FaFilter } from 'react-icons/fa';

function Patients() {
  const [patients, setPatients] = useState([]);
  const [exams, setExams] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [filters, setFilters] = useState({
    busqueda: '',
    estado: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    loadPatients();
  }, [filters]);

  const loadData = async () => {
    try {
      const [examsRes, companiesRes] = await Promise.all([
        examService.getAll(),
        companyService.getAll()
      ]);
      
      if (examsRes.success) setExams(examsRes.data);
      if (companiesRes.success) setCompanies(companiesRes.data);
      
      await loadPatients();
    } catch (error) {
      console.error('Error al cargar datos:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadPatients = async () => {
    try {
      const response = await patientService.getAll(filters);
      if (response.success) {
        setPatients(response.data);
      }
    } catch (error) {
      console.error('Error al cargar pacientes:', error);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleAddPatient = () => {
    setSelectedPatient(null);
    setShowModal(true);
  };

  const handleEditPatient = (patient) => {
    setSelectedPatient(patient);
    setShowModal(true);
  };

  const handleDeletePatient = async (id, nombre) => {
    if (window.confirm(`¿Estás seguro de eliminar al paciente ${nombre}?`)) {
      try {
        const response = await patientService.delete(id);
        if (response.success) {
          alert('Paciente eliminado exitosamente');
          loadPatients();
        }
      } catch (error) {
        alert('Error al eliminar paciente: ' + error.message);
      }
    }
  };

  const handleFormSuccess = () => {
    setShowModal(false);
    loadPatients();
  };

  const getStatusBadge = (estado) => {
    const badges = {
      'Pendiente': 'badge-warning',
      'Realizado': 'badge-success',
      'Cancelado': 'badge-danger'
    };
    return <span className={`badge ${badges[estado]}`}>{estado}</span>;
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
      <div className="page-header fade-in">
        <h1 className="page-title">Gestión de Pacientes</h1>
        <button onClick={handleAddPatient} className="btn btn-primary">
          <FaPlus /> Nuevo Paciente
        </button>
      </div>

      <div className="filters-section fade-in">
        <div className="filters-row">
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label><FaSearch /> Buscar</label>
            <input
              type="text"
              name="busqueda"
              className="form-control"
              placeholder="Nombre, documento o empresa..."
              value={filters.busqueda}
              onChange={handleFilterChange}
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label><FaFilter /> Estado</label>
            <select
              name="estado"
              className="form-control"
              value={filters.estado}
              onChange={handleFilterChange}
            >
              <option value="">Todos</option>
              <option value="Pendiente">Pendiente</option>
              <option value="Realizado">Realizado</option>
              <option value="Cancelado">Cancelado</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card fade-in">
        <div className="card-header">
          <h2 className="card-title">
            Listado de Pacientes ({patients.length})
          </h2>
        </div>
        <div className="card-body">
          {patients.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📋</div>
              <h3 className="empty-state-title">No hay pacientes registrados</h3>
              <p className="empty-state-text">
                Comienza agregando un nuevo paciente haciendo clic en el botón "Nuevo Paciente"
              </p>
            </div>
          ) : (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Nombre Completo</th>
                    <th>Documento</th>
                    <th>Celular</th>
                    <th>EPS</th>
                    <th>Tipo de Examen</th>
                    <th>Empresa</th>
                    <th>Fecha Examen</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((patient) => (
                    <tr key={patient.id}>
                      <td>{patient.nombre_completo}</td>
                      <td>{patient.tipo_documento} {patient.numero_documento}</td>
                      <td>{patient.celular}</td>
                      <td>{patient.eps}</td>
                      <td>{patient.tipo_examen}</td>
                      <td>{patient.empresa_solicitante}</td>
                      <td>{new Date(patient.fecha_examen).toLocaleDateString('es-CO')}</td>
                      <td>{getStatusBadge(patient.estado)}</td>
                      <td>
                        <div className="table-actions">
                          <button
                            onClick={() => handleEditPatient(patient)}
                            className="btn btn-sm btn-secondary"
                            title="Editar"
                          >
                            <FaEdit />
                          </button>
                          <button
                            onClick={() => handleDeletePatient(patient.id, patient.nombre_completo)}
                            className="btn btn-sm btn-danger"
                            title="Eliminar"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <PatientForm
          patient={selectedPatient}
          exams={exams}
          companies={companies}
          onClose={() => setShowModal(false)}
          onSuccess={handleFormSuccess}
        />
      )}
    </div>
  );
}

export default Patients;
