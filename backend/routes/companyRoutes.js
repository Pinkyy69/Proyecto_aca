const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authMiddleware } = require('../middlewares/authMiddleware');

// Todas las rutas requieren autenticación
router.use(authMiddleware);

// Obtener todas las empresas
router.get('/', async (req, res) => {
  try {
    const [companies] = await db.query(
      'SELECT * FROM empresas WHERE activo = TRUE ORDER BY nombre'
    );

    res.json({
      success: true,
      data: companies
    });
  } catch (error) {
    console.error('Error al obtener empresas:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener empresas',
      error: error.message
    });
  }
});

// Crear empresa
router.post('/', async (req, res) => {
  try {
    const { nit, nombre, direccion, telefono, email } = req.body;

    if (!nit || !nombre) {
      return res.status(400).json({
        success: false,
        message: 'El NIT y el nombre son requeridos'
      });
    }

    const [result] = await db.query(
      'INSERT INTO empresas (nit, nombre, direccion, telefono, email) VALUES (?, ?, ?, ?, ?)',
      [nit, nombre, direccion, telefono, email]
    );

    res.status(201).json({
      success: true,
      message: 'Empresa creada exitosamente',
      data: { id: result.insertId }
    });
  } catch (error) {
    console.error('Error al crear empresa:', error);
    res.status(500).json({
      success: false,
      message: 'Error al crear empresa',
      error: error.message
    });
  }
});

module.exports = router;
