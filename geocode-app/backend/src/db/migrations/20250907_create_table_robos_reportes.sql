-- 2025-09-07: Tabla para reportes de robos
-- Ajusta `users(id)` al nombre real de tu tabla/PK de usuarios.

CREATE TABLE IF NOT EXISTS robos_reportes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  fecha_robo DATE NOT NULL,
  lugar_robo VARCHAR(255) NOT NULL,
  link_denuncia VARCHAR(1024) NOT NULL,
  equipo ENUM('estacion_total','nivel_precision','gps','drone','otro') NOT NULL,
  equipo_otro VARCHAR(255) NULL,
  serial VARCHAR(100) NOT NULL,
  marca VARCHAR(100) NOT NULL,
  otras_descripciones TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_robos_user FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE ON UPDATE CASCADE
);
