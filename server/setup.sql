-- Crear la base de datos (ejecutar en MySQL como root o usuario con permisos)
CREATE DATABASE IF NOT EXISTS empleados;
USE empleados;

-- Crear la tabla empleados
CREATE TABLE IF NOT EXISTS empleados (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  edad INT NOT NULL,
  pais VARCHAR(100) NOT NULL,
  cargo VARCHAR(100) NOT NULL,
  anios INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
