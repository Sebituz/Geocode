import bcrypt from 'bcryptjs';
import { pool } from '../db.js';

export async function register(req, res) {
  try {
    const { nombres, apellidos, dia, mes, anio, cedula, email, password } = req.body;
    if (!nombres || !apellidos || !dia || !mes || !anio || !cedula || !email || !password) {
      return res.status(400).json({ error: 'Faltan campos' });
    }
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email.toLowerCase()]);
    if (existing.length > 0) return res.status(409).json({ error: 'El correo ya está registrado' });

    const birthdate = `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
    const password_hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO users (nombres, apellidos, birthdate, cedula, email, password_hash) VALUES (?, ?, ?, ?, ?, ?)',
      [nombres, apellidos, birthdate, cedula, email.toLowerCase(), password_hash]
    );
    req.session.userId = result.insertId;
    req.session.email = email.toLowerCase();
    req.session.nombres = nombres;
    return res.status(201).json({ ok: true, id: result.insertId, nombres });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Error en el servidor' });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Faltan credenciales' });
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email.toLowerCase()]);
    if (rows.length === 0) return res.status(401).json({ error: 'Credenciales inválidas' });
    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: 'Credenciales inválidas' });
    req.session.userId = user.id;
    req.session.email = user.email;
    req.session.nombres = user.nombres;
    return res.json({ ok: true, nombres: user.nombres });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Error en el servidor' });
  }
}

export async function me(req, res) {
  if (!req.session.userId) return res.status(401).json({ ok: false });
  return res.json({ ok: true, id: req.session.userId, email: req.session.email, nombres: req.session.nombres });
}

export async function logout(req, res) {
  req.session.destroy(() => {
    res.json({ ok: true });
  });
}
