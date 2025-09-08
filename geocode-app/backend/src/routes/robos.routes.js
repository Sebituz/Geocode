// backend/src/routes/robos.routes.js
import { Router } from "express";
import {
  crearReporte,
  listarMisReportes,
} from "../controllers/robos.controller.js";
import { validarReporteRobo } from "../validators/robos.validator.js";

const router = Router();

function getUserId(req) {
  // Primero, sesión (tu login ya la setea)
  if (req.session?.userId) return Number(req.session.userId);

  // Si usas JWT en el futuro:
  // if (req.user?.id) return Number(req.user.id);

  // Fallback de pruebas locales (quitar en prod)
  const fromHeader = req.headers["x-user-id"];
  return fromHeader ? Number(fromHeader) : null;
}

// Crear un reporte de robo
router.post("/api/robos", validarReporteRobo, async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) {
      return res
        .status(401)
        .json({ ok: false, error: "No autenticado: faltó user_id" });
    }
    const result = await crearReporte({ ...req.body, user_id: userId });
    return res.status(201).json({ ok: true, id: result.insertId });
  } catch (err) {
    console.error("Error al crear reporte:", err);
    return res.status(500).json({ ok: false, error: "Error interno" });
  }
});

// Listar mis reportes
router.get("/api/robos", async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) {
      return res.status(401).json({ ok: false, error: "No autenticado" });
    }
    const filas = await listarMisReportes(userId);
    return res.json({ ok: true, data: filas });
  } catch (err) {
    console.error("Error al listar reportes:", err);
    return res.status(500).json({ ok: false, error: "Error interno" });
  }
});

export default router; // 👈 importante en ESM
