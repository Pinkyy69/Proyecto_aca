-- Base de datos para IPS ALMA VIDA
-- Sistema de Gestión de Pacientes y Citas

DROP DATABASE IF EXISTS ips_alma_vida;
CREATE DATABASE ips_alma_vida CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ips_alma_vida;

-- Tabla de Usuarios (para autenticación)
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_completo VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    rol ENUM('admin', 'usuario') DEFAULT 'usuario',
    activo BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabla de Pacientes
CREATE TABLE pacientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_completo VARCHAR(150) NOT NULL,
    tipo_documento ENUM('CC', 'TI', 'CE', 'Pasaporte', 'RC') NOT NULL,
    numero_documento VARCHAR(20) UNIQUE NOT NULL,
    direccion VARCHAR(200),
    telefono VARCHAR(15),
    celular VARCHAR(15) NOT NULL,
    fecha_nacimiento DATE NOT NULL,
    edad INT,
    eps VARCHAR(100) NOT NULL,
    contacto_adicional VARCHAR(100),
    parentesco_contacto VARCHAR(50),
    tipo_examen VARCHAR(100) NOT NULL,
    empresa_solicitante VARCHAR(150) NOT NULL,
    fecha_examen DATE NOT NULL,
    estado ENUM('Pendiente', 'Realizado', 'Cancelado') DEFAULT 'Pendiente',
    observaciones TEXT,
    usuario_registro INT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_registro) REFERENCES usuarios(id) ON DELETE SET NULL,
    INDEX idx_documento (numero_documento),
    INDEX idx_fecha_examen (fecha_examen),
    INDEX idx_empresa (empresa_solicitante)
) ENGINE=InnoDB;

-- Tabla de Tipos de Exámenes (catálogo)
CREATE TABLE tipos_examenes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion TEXT,
    activo BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabla de Empresas (catálogo)
CREATE TABLE empresas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nit VARCHAR(20) UNIQUE NOT NULL,
    nombre VARCHAR(150) NOT NULL,
    direccion VARCHAR(200),
    telefono VARCHAR(15),
    email VARCHAR(100),
    activo BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Insertar usuario administrador por defecto
-- Contraseña: admin123 (hasheada con bcrypt)
INSERT INTO usuarios (nombre_completo, email, password, rol) VALUES
('Administrador Sistema', 'admin@ipsalmavida.com', '$2a$10$x1mdZs4zpQuM0RWd72Co9.CwhB4NNjnZOxTflNof4SVMp72X1wIwi', 'admin');

-- Insertar tipos de exámenes predefinidos
INSERT INTO tipos_examenes (nombre, descripcion) VALUES
('Examen de Ingreso', 'Examen médico ocupacional de ingreso'),
('Examen Periódico', 'Examen médico ocupacional periódico'),
('Examen de Retiro', 'Examen médico ocupacional de retiro'),
('Examen Post-incapacidad', 'Examen médico posterior a incapacidad'),
('Examen de Alturas', 'Examen médico para trabajo en alturas'),
('Examen de Espacios Confinados', 'Examen médico para trabajo en espacios confinados'),
('Audiometría', 'Examen de audiometría ocupacional'),
('Visiometría', 'Examen de visiometría ocupacional'),
('Espirometría', 'Examen de función pulmonar'),
('Laboratorio Clínico', 'Exámenes de laboratorio clínico');

-- Insertar empresas de ejemplo
INSERT INTO empresas (nit, nombre, direccion, telefono, email) VALUES
('900123456-1', 'Construcciones del Sur S.A.S', 'Calle 10 # 20-30', '3001234567', 'rrhh@construccionesdelsur.com'),
('800234567-2', 'Industrias Metálicas Ltda', 'Av. Industrial # 45-67', '3112345678', 'talento@industriasmetalicas.com'),
('700345678-3', 'Servicios Logísticos Unidos', 'Carrera 80 # 12-34', '3223456789', 'personal@logisticosunidos.com');

-- Insertar algunos pacientes de ejemplo
INSERT INTO pacientes (
    nombre_completo, tipo_documento, numero_documento, direccion, 
    telefono, celular, fecha_nacimiento, edad, eps, 
    contacto_adicional, parentesco_contacto, tipo_examen, 
    empresa_solicitante, fecha_examen, usuario_registro
) VALUES
('Juan Pérez García', 'CC', '1234567890', 'Calle 15 # 20-30', '6011234567', '3101234567', '1990-05-15', 33, 'SURA', 'María Pérez', 'Hermana', 'Examen de Ingreso', 'Construcciones del Sur S.A.S', '2026-03-15', 1),
('María López Rodríguez', 'CC', '9876543210', 'Carrera 20 # 30-40', '6012345678', '3112345678', '1985-08-20', 38, 'Nueva EPS', 'Carlos López', 'Esposo', 'Examen Periódico', 'Industrias Metálicas Ltda', '2026-03-20', 1),
('Carlos Martínez Sánchez', 'CC', '5555555555', 'Av. Principal # 50-60', '6013456789', '3123456789', '1995-12-10', 28, 'Sanitas', 'Ana Martínez', 'Madre', 'Examen de Alturas', 'Servicios Logísticos Unidos', '2026-03-18', 1);

-- Vista para reportes de pacientes
CREATE VIEW vista_pacientes_completa AS
SELECT 
    p.id,
    p.nombre_completo,
    p.tipo_documento,
    p.numero_documento,
    p.direccion,
    p.telefono,
    p.celular,
    p.fecha_nacimiento,
    p.edad,
    p.eps,
    p.contacto_adicional,
    p.parentesco_contacto,
    p.tipo_examen,
    p.empresa_solicitante,
    p.fecha_examen,
    p.estado,
    p.observaciones,
    u.nombre_completo AS registrado_por,
    p.fecha_creacion,
    p.fecha_actualizacion
FROM pacientes p
LEFT JOIN usuarios u ON p.usuario_registro = u.id;

-- Procedimiento almacenado para buscar pacientes
DELIMITER //
CREATE PROCEDURE buscar_pacientes(
    IN busqueda VARCHAR(100)
)
BEGIN
    SELECT * FROM vista_pacientes_completa
    WHERE nombre_completo LIKE CONCAT('%', busqueda, '%')
       OR numero_documento LIKE CONCAT('%', busqueda, '%')
       OR empresa_solicitante LIKE CONCAT('%', busqueda, '%')
    ORDER BY fecha_examen DESC;
END //
DELIMITER ;

-- Trigger para calcular edad automáticamente
DELIMITER //
CREATE TRIGGER calcular_edad_insert BEFORE INSERT ON pacientes
FOR EACH ROW
BEGIN
    SET NEW.edad = TIMESTAMPDIFF(YEAR, NEW.fecha_nacimiento, CURDATE());
END //

CREATE TRIGGER calcular_edad_update BEFORE UPDATE ON pacientes
FOR EACH ROW
BEGIN
    SET NEW.edad = TIMESTAMPDIFF(YEAR, NEW.fecha_nacimiento, CURDATE());
END //
DELIMITER ;

-- Índices adicionales para mejorar el rendimiento
CREATE INDEX idx_nombre_paciente ON pacientes(nombre_completo);
CREATE INDEX idx_estado_paciente ON pacientes(estado);
CREATE INDEX idx_fecha_creacion ON pacientes(fecha_creacion);

-- Mostrar resumen de la base de datos
SELECT 'Base de datos IPS ALMA VIDA creada exitosamente' AS mensaje;
SELECT COUNT(*) AS total_usuarios FROM usuarios;
SELECT COUNT(*) AS total_pacientes FROM pacientes;
SELECT COUNT(*) AS total_tipos_examenes FROM tipos_examenes;
SELECT COUNT(*) AS total_empresas FROM empresas;
