const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authMiddleware } = require('../middlewares/authMiddleware');

// Todas las rutas requieren autenticación
router.use(authMiddleware);

// Obtener todos los tipos de exámenes
router.get('/', async (req, res) => {
  try {
    const [exams] = await db.query(
      'SELECT * FROM tipos_examenes WHERE activo = TRUE ORDER BY nombre'
    );

    res.json({
      success: true,
      data: exams
    });
  } catch (error) {
    console.error('Error al obtener tipos de exámenes:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener tipos de exámenes',
      error: error.message
    });
  }
});

// Crear tipo de examen
router.post('/', async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;

    if (!nombre) {
      return res.status(400).json({
        success: false,
        message: 'El nombre del examen es requerido'
      });
    }

    const [result] = await db.query(
      'INSERT INTO tipos_examenes (nombre, descripcion) VALUES (?, ?)',
      [nombre, descripcion]
    );

    res.status(201).json({
      success: true,
      message: 'Tipo de examen creado exitosamente',
      data: { id: result.insertId }
    });
  } catch (error) {
    console.error('Error al crear tipo de examen:', error);
    res.status(500).json({
      success: false,
      message: 'Error al crear tipo de examen',
      error: error.message
    });
  }
});

module.exports = router;
