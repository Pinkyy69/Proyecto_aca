const db = require('../config/database');

class User {
  // Buscar usuario por email
  static async findByEmail(email) {
    try {
      const [rows] = await db.query(
        'SELECT * FROM usuarios WHERE email = ? AND activo = TRUE',
        [email]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  // Buscar usuario por ID
  static async findById(id) {
    try {
      const [rows] = await db.query(
        'SELECT id, nombre_completo, email, rol, activo, fecha_creacion FROM usuarios WHERE id = ? AND activo = TRUE',
        [id]
      );
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  // Crear nuevo usuario
  static async create(userData) {
    try {
      const { nombre_completo, email, password, rol } = userData;
      const [result] = await db.query(
        'INSERT INTO usuarios (nombre_completo, email, password, rol) VALUES (?, ?, ?, ?)',
        [nombre_completo, email, password, rol || 'usuario']
      );
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  // Obtener todos los usuarios (sin contraseñas)
  static async findAll() {
    try {
      const [rows] = await db.query(
        'SELECT id, nombre_completo, email, rol, activo, fecha_creacion FROM usuarios WHERE activo = TRUE ORDER BY fecha_creacion DESC'
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Actualizar usuario
  static async update(id, userData) {
    try {
      const { nombre_completo, email, rol } = userData;
      const [result] = await db.query(
        'UPDATE usuarios SET nombre_completo = ?, email = ?, rol = ? WHERE id = ?',
        [nombre_completo, email, rol, id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  // Desactivar usuario (soft delete)
  static async deactivate(id) {
    try {
      const [result] = await db.query(
        'UPDATE usuarios SET activo = FALSE WHERE id = ?',
        [id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = User;
