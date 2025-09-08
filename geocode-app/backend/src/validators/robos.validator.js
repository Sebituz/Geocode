// backend/src/validators/robos.validator.js
import { body, validationResult } from "express-validator";

export const validarReporteRobo = [
  body("fecha_robo")
    .isISO8601()
    .withMessage("fecha_robo debe ser fecha válida (YYYY-MM-DD)"),
  body("lugar_robo")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("lugar_robo es obligatorio"),
  body("link_denuncia")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("link_denuncia es obligatorio")
    .isLength({ max: 1024 })
    .withMessage("link_denuncia demasiado largo"),
  body("equipo")
    .isIn(["estacion_total", "nivel_precision", "gps", "drone", "otro"])
    .withMessage("equipo inválido"),
  body("serial")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("serial es obligatorio"),
  body("marca")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("marca es obligatorio"),
  body("otras_descripciones")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("otras_descripciones es obligatorio"),
  body("equipo_otro").custom((value, { req }) => {
    if (req.body.equipo === "otro" && (!value || !String(value).trim())) {
      throw new Error("equipo_otro es obligatorio cuando equipo=otro");
    }
    return true;
  }),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ ok: false, errors: errors.array() });
    }
    next();
  },
];
