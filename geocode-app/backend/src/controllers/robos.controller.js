// backend/src/controllers/robos.controller.js
import { pool } from "../db.js";

/**
 * Crear un nuevo reporte de robo
 * @param {Object} payload - Datos del reporte
 */
export async function crearReporte(payload) {
  const {
    user_id,
    fecha_robo,
    lugar_robo,
    link_denuncia,
    equipo,
    equipo_otro,
    serial,
    marca,
    otras_descripciones,
  } = payload;

  const sql = `
    INSERT INTO robos_reportes
    (user_id, fecha_robo, lugar_robo, link_denuncia, equipo, equipo_otro, serial, marca, otras_descripciones)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const params = [
    user_id,
    fecha_robo,
    lugar_robo,
    link_denuncia,
    equipo,
    equipo === "otro" ? equipo_otro || "" : null,
    serial,
    marca,
    otras_descripciones,
  ];

  const [result] = await pool.execute(sql, params);
  return result;
}

/**
 * Listar reportes de robo de un usuario
 * @param {number} user_id - ID del usuario
 */
export async function listarMisReportes(user_id) {
  const [rows] = await pool.execute(
    `SELECT * FROM robos_reportes WHERE user_id = ? ORDER BY created_at DESC`,
    [user_id]
  );
  return rows;
}
