const db = require('../config/database');

class Patient {
  // Obtener todos los pacientes
  static async findAll(filters = {}) {
    try {
      let query = 'SELECT * FROM vista_pacientes_completa WHERE 1=1';
      const params = [];

      // Aplicar filtros
      if (filters.busqueda) {
        query += ' AND (nombre_completo LIKE ? OR numero_documento LIKE ? OR empresa_solicitante LIKE ?)';
        const searchTerm = `%${filters.busqueda}%`;
        params.push(searchTerm, searchTerm, searchTerm);
      }

      if (filters.estado) {
        query += ' AND estado = ?';
        params.push(filters.estado);
      }

      if (filters.fecha_desde) {
        query += ' AND fecha_examen >= ?';
        params.push(filters.fecha_desde);
      }

      if (filters.fecha_hasta) {
        query += ' AND fecha_examen <= ?';
        params.push(filters.fecha_hasta);
      }

      query += ' ORDER BY fecha_examen DESC';

      const [rows] = await db.query(query, params);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Buscar paciente por ID
  static async findById(id) {
    try {
      const [rows] = await db.query(
        'SELECT * FROM vista_pacientes_completa WHERE id = ?',
        [id]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  // Buscar paciente por número de documento
  static async findByDocument(numero_documento) {
    try {
      const [rows] = await db.query(
        'SELECT * FROM pacientes WHERE numero_documento = ?',
        [numero_documento]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  // Crear nuevo paciente
  static async create(patientData) {
    try {
      const {
        nombre_completo,
        tipo_documento,
        numero_documento,
        direccion,
        telefono,
        celular,
        fecha_nacimiento,
        eps,
        contacto_adicional,
        parentesco_contacto,
        tipo_examen,
        empresa_solicitante,
        fecha_examen,
        observaciones,
        usuario_registro
      } = patientData;

      const [result] = await db.query(
        `INSERT INTO pacientes (
          nombre_completo, tipo_documento, numero_documento, direccion,
          telefono, celular, fecha_nacimiento, eps,
          contacto_adicional, parentesco_contacto, tipo_examen,
          empresa_solicitante, fecha_examen, observaciones, usuario_registro
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          nombre_completo,
          tipo_documento,
          numero_documento,
          direccion,
          telefono,
          celular,
          fecha_nacimiento,
          eps,
          contacto_adicional,
          parentesco_contacto,
          tipo_examen,
          empresa_solicitante,
          fecha_examen,
          observaciones,
          usuario_registro
        ]
      );

      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  // Actualizar paciente
  static async update(id, patientData) {
    try {
      const {
        nombre_completo,
        tipo_documento,
        numero_documento,
        direccion,
        telefono,
        celular,
        fecha_nacimiento,
        eps,
        contacto_adicional,
        parentesco_contacto,
        tipo_examen,
        empresa_solicitante,
        fecha_examen,
        estado,
        observaciones
      } = patientData;

      const [result] = await db.query(
        `UPDATE pacientes SET
          nombre_completo = ?,
          tipo_documento = ?,
          numero_documento = ?,
          direccion = ?,
          telefono = ?,
          celular = ?,
          fecha_nacimiento = ?,
          eps = ?,
          contacto_adicional = ?,
          parentesco_contacto = ?,
          tipo_examen = ?,
          empresa_solicitante = ?,
          fecha_examen = ?,
          estado = ?,
          observaciones = ?
        WHERE id = ?`,
        [
          nombre_completo,
          tipo_documento,
          numero_documento,
          direccion,
          telefono,
          celular,
          fecha_nacimiento,
          eps,
          contacto_adicional,
          parentesco_contacto,
          tipo_examen,
          empresa_solicitante,
          fecha_examen,
          estado,
          observaciones,
          id
        ]
      );

      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  // Eliminar paciente
  static async delete(id) {
    try {
      const [result] = await db.query('DELETE FROM pacientes WHERE id = ?', [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  // Obtener estadísticas
  static async getStats() {
    try {
      const [stats] = await db.query(`
        SELECT 
          COUNT(*) as total,
          SUM(CASE WHEN estado = 'Pendiente' THEN 1 ELSE 0 END) as pendientes,
          SUM(CASE WHEN estado = 'Realizado' THEN 1 ELSE 0 END) as realizados,
          SUM(CASE WHEN estado = 'Cancelado' THEN 1 ELSE 0 END) as cancelados,
          SUM(CASE WHEN fecha_examen = CURDATE() THEN 1 ELSE 0 END) as hoy
        FROM pacientes
      `);
      return stats[0];
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Patient;
