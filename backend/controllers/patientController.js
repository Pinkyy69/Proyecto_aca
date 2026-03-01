const { validationResult } = require('express-validator');
const Patient = require('../models/Patient');

class PatientController {
  // Obtener todos los pacientes con filtros opcionales
  static async getAll(req, res) {
    try {
      const filters = {
        busqueda: req.query.busqueda,
        estado: req.query.estado,
        fecha_desde: req.query.fecha_desde,
        fecha_hasta: req.query.fecha_hasta
      };

      const patients = await Patient.findAll(filters);

      res.json({
        success: true,
        count: patients.length,
        data: patients
      });
    } catch (error) {
      console.error('Error al obtener pacientes:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener pacientes',
        error: error.message
      });
    }
  }

  // Obtener paciente por ID
  static async getById(req, res) {
    try {
      const { id } = req.params;
      const patient = await Patient.findById(id);

      if (!patient) {
        return res.status(404).json({
          success: false,
          message: 'Paciente no encontrado'
        });
      }

      res.json({
        success: true,
        data: patient
      });
    } catch (error) {
      console.error('Error al obtener paciente:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener paciente',
        error: error.message
      });
    }
  }

  // Crear nuevo paciente
  static async create(req, res) {
    try {
      // Validar datos
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array()
        });
      }

      // Verificar si el documento ya existe
      const existingPatient = await Patient.findByDocument(req.body.numero_documento);
      if (existingPatient) {
        return res.status(400).json({
          success: false,
          message: 'Ya existe un paciente con ese número de documento'
        });
      }

      // Agregar ID del usuario que registra
      const patientData = {
        ...req.body,
        usuario_registro: req.user.id
      };

      const patientId = await Patient.create(patientData);

      res.status(201).json({
        success: true,
        message: 'Paciente registrado exitosamente',
        data: { id: patientId }
      });
    } catch (error) {
      console.error('Error al crear paciente:', error);
      res.status(500).json({
        success: false,
        message: 'Error al crear paciente',
        error: error.message
      });
    }
  }

  // Actualizar paciente
  static async update(req, res) {
    try {
      const { id } = req.params;

      // Validar datos
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array()
        });
      }

      // Verificar si el paciente existe
      const existingPatient = await Patient.findById(id);
      if (!existingPatient) {
        return res.status(404).json({
          success: false,
          message: 'Paciente no encontrado'
        });
      }

      // Si se está cambiando el documento, verificar que no esté en uso
      if (req.body.numero_documento !== existingPatient.numero_documento) {
        const patientWithDocument = await Patient.findByDocument(req.body.numero_documento);
        if (patientWithDocument) {
          return res.status(400).json({
            success: false,
            message: 'Ya existe un paciente con ese número de documento'
          });
        }
      }

      const updated = await Patient.update(id, req.body);

      if (!updated) {
        return res.status(400).json({
          success: false,
          message: 'No se pudo actualizar el paciente'
        });
      }

      res.json({
        success: true,
        message: 'Paciente actualizado exitosamente'
      });
    } catch (error) {
      console.error('Error al actualizar paciente:', error);
      res.status(500).json({
        success: false,
        message: 'Error al actualizar paciente',
        error: error.message
      });
    }
  }

  // Eliminar paciente
  static async delete(req, res) {
    try {
      const { id } = req.params;

      // Verificar si el paciente existe
      const patient = await Patient.findById(id);
      if (!patient) {
        return res.status(404).json({
          success: false,
          message: 'Paciente no encontrado'
        });
      }

      const deleted = await Patient.delete(id);

      if (!deleted) {
        return res.status(400).json({
          success: false,
          message: 'No se pudo eliminar el paciente'
        });
      }

      res.json({
        success: true,
        message: 'Paciente eliminado exitosamente'
      });
    } catch (error) {
      console.error('Error al eliminar paciente:', error);
      res.status(500).json({
        success: false,
        message: 'Error al eliminar paciente',
        error: error.message
      });
    }
  }

  // Obtener estadísticas
  static async getStats(req, res) {
    try {
      const stats = await Patient.getStats();

      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      console.error('Error al obtener estadísticas:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener estadísticas',
        error: error.message
      });
    }
  }
}

module.exports = PatientController;
