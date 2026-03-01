import React, { useState, useEffect } from 'react';
import { patientService } from '../services/api';
import { FaSave, FaTimes } from 'react-icons/fa';

function PatientForm({ patient, exams, companies, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    nombre_completo: '',
    tipo_documento: 'CC',
    numero_documento: '',
    direccion: '',
    telefono: '',
    celular: '',
    fecha_nacimiento: '',
    eps: '',
    contacto_adicional: '',
    parentesco_contacto: '',
    tipo_examen: '',
    empresa_solicitante: '',
    fecha_examen: '',
    estado: 'Pendiente',
    observaciones: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (patient) {
      // Formatear fechas para el input date
      const formattedPatient = {
        ...patient,
        fecha_nacimiento: patient.fecha_nacimiento?.split('T')[0] || '',
        fecha_examen: patient.fecha_examen?.split('T')[0] || ''
      };
      setFormData(formattedPatient);
    }
  }, [patient]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Limpiar error del campo al escribir
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.nombre_completo.trim()) {
      newErrors.nombre_completo = 'El nombre completo es requerido';
    }

    if (!formData.numero_documento.trim()) {
      newErrors.numero_documento = 'El número de documento es requerido';
    }

    if (!formData.celular.trim() || !/^[0-9]{10}$/.test(formData.celular)) {
      newErrors.celular = 'El celular debe tener 10 dígitos';
    }

    if (!formData.fecha_nacimiento) {
      newErrors.fecha_nacimiento = 'La fecha de nacimiento es requerida';
    }

    if (!formData.eps.trim()) {
      newErrors.eps = 'La EPS es requerida';
    }

    if (!formData.tipo_examen.trim()) {
      newErrors.tipo_examen = 'El tipo de examen es requerido';
    }

    if (!formData.empresa_solicitante.trim()) {
      newErrors.empresa_solicitante = 'La empresa es requerida';
    }

    if (!formData.fecha_examen) {
      newErrors.fecha_examen = 'La fecha del examen es requerida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      let response;
      if (patient) {
        response = await patientService.update(patient.id, formData);
      } else {
        response = await patientService.create(formData);
      }

      if (response.success) {
        alert(patient ? 'Paciente actualizado exitosamente' : 'Paciente registrado exitosamente');
        onSuccess();
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Error al guardar paciente';
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {patient ? 'Editar Paciente' : 'Nuevo Paciente'}
          </h2>
          <button onClick={onClose} className="modal-close">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-row">
              <div className="form-group">
                <label>
                  Nombre Completo <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="nombre_completo"
                  className={`form-control ${errors.nombre_completo ? 'error' : ''}`}
                  value={formData.nombre_completo}
                  onChange={handleChange}
                />
                {errors.nombre_completo && (
                  <span className="error-message">{errors.nombre_completo}</span>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  Tipo de Documento <span className="required">*</span>
                </label>
                <select
                  name="tipo_documento"
                  className="form-control"
                  value={formData.tipo_documento}
                  onChange={handleChange}
                >
                  <option value="CC">Cédula de Ciudadanía</option>
                  <option value="TI">Tarjeta de Identidad</option>
                  <option value="CE">Cédula de Extranjería</option>
                  <option value="Pasaporte">Pasaporte</option>
                  <option value="RC">Registro Civil</option>
                </select>
              </div>

              <div className="form-group">
                <label>
                  Número de Documento <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="numero_documento"
                  className={`form-control ${errors.numero_documento ? 'error' : ''}`}
                  value={formData.numero_documento}
                  onChange={handleChange}
                />
                {errors.numero_documento && (
                  <span className="error-message">{errors.numero_documento}</span>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Dirección</label>
                <input
                  type="text"
                  name="direccion"
                  className="form-control"
                  value={formData.direccion}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Teléfono</label>
                <input
                  type="text"
                  name="telefono"
                  className="form-control"
                  value={formData.telefono}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  Celular <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="celular"
                  className={`form-control ${errors.celular ? 'error' : ''}`}
                  value={formData.celular}
                  onChange={handleChange}
                  maxLength="10"
                />
                {errors.celular && (
                  <span className="error-message">{errors.celular}</span>
                )}
              </div>

              <div className="form-group">
                <label>
                  Fecha de Nacimiento <span className="required">*</span>
                </label>
                <input
                  type="date"
                  name="fecha_nacimiento"
                  className={`form-control ${errors.fecha_nacimiento ? 'error' : ''}`}
                  value={formData.fecha_nacimiento}
                  onChange={handleChange}
                />
                {errors.fecha_nacimiento && (
                  <span className="error-message">{errors.fecha_nacimiento}</span>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  EPS <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="eps"
                  className={`form-control ${errors.eps ? 'error' : ''}`}
                  value={formData.eps}
                  onChange={handleChange}
                />
                {errors.eps && (
                  <span className="error-message">{errors.eps}</span>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Contacto Adicional</label>
                <input
                  type="text"
                  name="contacto_adicional"
                  className="form-control"
                  value={formData.contacto_adicional}
                  onChange={handleChange}
                  placeholder="Nombre del contacto"
                />
              </div>

              <div className="form-group">
                <label>Parentesco</label>
                <input
                  type="text"
                  name="parentesco_contacto"
                  className="form-control"
                  value={formData.parentesco_contacto}
                  onChange={handleChange}
                  placeholder="Madre, Padre, Hermano, etc."
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  Tipo de Examen <span className="required">*</span>
                </label>
                {exams.length > 0 ? (
                  <select
                    name="tipo_examen"
                    className={`form-control ${errors.tipo_examen ? 'error' : ''}`}
                    value={formData.tipo_examen}
                    onChange={handleChange}
                  >
                    <option value="">Seleccionar...</option>
                    {exams.map((exam) => (
                      <option key={exam.id} value={exam.nombre}>
                        {exam.nombre}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    name="tipo_examen"
                    className={`form-control ${errors.tipo_examen ? 'error' : ''}`}
                    value={formData.tipo_examen}
                    onChange={handleChange}
                  />
                )}
                {errors.tipo_examen && (
                  <span className="error-message">{errors.tipo_examen}</span>
                )}
              </div>

              <div className="form-group">
                <label>
                  Empresa Solicitante <span className="required">*</span>
                </label>
                {companies.length > 0 ? (
                  <select
                    name="empresa_solicitante"
                    className={`form-control ${errors.empresa_solicitante ? 'error' : ''}`}
                    value={formData.empresa_solicitante}
                    onChange={handleChange}
                  >
                    <option value="">Seleccionar...</option>
                    {companies.map((company) => (
                      <option key={company.id} value={company.nombre}>
                        {company.nombre}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    name="empresa_solicitante"
                    className={`form-control ${errors.empresa_solicitante ? 'error' : ''}`}
                    value={formData.empresa_solicitante}
                    onChange={handleChange}
                  />
                )}
                {errors.empresa_solicitante && (
                  <span className="error-message">{errors.empresa_solicitante}</span>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  Fecha del Examen <span className="required">*</span>
                </label>
                <input
                  type="date"
                  name="fecha_examen"
                  className={`form-control ${errors.fecha_examen ? 'error' : ''}`}
                  value={formData.fecha_examen}
                  onChange={handleChange}
                />
                {errors.fecha_examen && (
                  <span className="error-message">{errors.fecha_examen}</span>
                )}
              </div>

              {patient && (
                <div className="form-group">
                  <label>Estado</label>
                  <select
                    name="estado"
                    className="form-control"
                    value={formData.estado}
                    onChange={handleChange}
                  >
                    <option value="Pendiente">Pendiente</option>
                    <option value="Realizado">Realizado</option>
                    <option value="Cancelado">Cancelado</option>
                  </select>
                </div>
              )}
            </div>

            <div className="form-group">
              <label>Observaciones</label>
              <textarea
                name="observaciones"
                className="form-control"
                rows="3"
                value={formData.observaciones}
                onChange={handleChange}
                placeholder="Información adicional..."
              ></textarea>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
              disabled={loading}
            >
              <FaTimes /> Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              <FaSave /> {loading ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PatientForm;
