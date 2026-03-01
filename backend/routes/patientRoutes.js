const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const PatientController = require('../controllers/patientController');
const { authMiddleware } = require('../middlewares/authMiddleware');

// Validaciones para paciente
const patientValidation = [
  body('nombre_completo')
    .trim()
    .notEmpty().withMessage('El nombre completo es requerido')
    .isLength({ min: 3 }).withMessage('El nombre debe tener al menos 3 caracteres'),
  body('tipo_documento')
    .notEmpty().withMessage('El tipo de documento es requerido')
    .isIn(['CC', 'TI', 'CE', 'Pasaporte', 'RC']).withMessage('Tipo de documento inválido'),
  body('numero_documento')
    .trim()
    .notEmpty().withMessage('El número de documento es requerido')
    .isLength({ min: 5 }).withMessage('El número de documento debe tener al menos 5 caracteres'),
  body('celular')
    .trim()
    .notEmpty().withMessage('El celular es requerido')
    .matches(/^[0-9]{10}$/).withMessage('El celular debe tener 10 dígitos'),
  body('fecha_nacimiento')
    .notEmpty().withMessage('La fecha de nacimiento es requerida')
    .isDate().withMessage('Debe ser una fecha válida'),
  body('eps')
    .trim()
    .notEmpty().withMessage('La EPS es requerida'),
  body('tipo_examen')
    .trim()
    .notEmpty().withMessage('El tipo de examen es requerido'),
  body('empresa_solicitante')
    .trim()
    .notEmpty().withMessage('La empresa solicitante es requerida'),
  body('fecha_examen')
    .notEmpty().withMessage('La fecha del examen es requerida')
    .isDate().withMessage('Debe ser una fecha válida')
];

// Todas las rutas requieren autenticación
router.use(authMiddleware);

// Rutas
router.get('/', PatientController.getAll);
router.get('/stats', PatientController.getStats);
router.get('/:id', PatientController.getById);
router.post('/', patientValidation, PatientController.create);
router.put('/:id', patientValidation, PatientController.update);
router.delete('/:id', PatientController.delete);

module.exports = router;
