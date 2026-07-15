CREATE DATABASE IF NOT EXISTS vistoria_frota
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE vistoria_frota;

CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'inspector') NOT NULL DEFAULT 'inspector',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY users_email_unique (email)
);

CREATE TABLE IF NOT EXISTS vehicles (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  plate VARCHAR(12) NOT NULL,
  brand VARCHAR(80) NOT NULL,
  model VARCHAR(100) NOT NULL,
  year SMALLINT UNSIGNED NULL,
  department VARCHAR(120) NULL,
  status ENUM('active', 'maintenance', 'inactive') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY vehicles_plate_unique (plate)
);

CREATE TABLE IF NOT EXISTS inspections (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  vehicle_id BIGINT UNSIGNED NOT NULL,
  inspector_id BIGINT UNSIGNED NOT NULL,
  odometer INT UNSIGNED NULL,
  result ENUM('approved', 'pending', 'rejected') NOT NULL DEFAULT 'pending',
  notes TEXT NULL,
  inspected_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY inspections_vehicle_id_index (vehicle_id),
  KEY inspections_inspector_id_index (inspector_id),
  CONSTRAINT inspections_vehicle_id_fk FOREIGN KEY (vehicle_id) REFERENCES vehicles (id),
  CONSTRAINT inspections_inspector_id_fk FOREIGN KEY (inspector_id) REFERENCES users (id)
);

INSERT INTO vehicles (plate, brand, model, year, department, status)
VALUES
  ('ABC1D23', 'Fiat', 'Strada', 2022, 'Obras', 'active'),
  ('DEF4G56', 'Chevrolet', 'S10', 2021, 'Saude', 'maintenance')
ON DUPLICATE KEY UPDATE plate = plate;
