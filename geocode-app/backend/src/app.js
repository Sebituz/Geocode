// backend/src/app.js
import express from "express";
import session from "express-session";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import cors from "cors";

import authRouter from "./routes/auth.routes.js";
import robosRoutes from "./routes/robos.routes.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || true,
    credentials: true,
  })
);

app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 8, // 8h
    },
  })
);

const publicPath = path.resolve(__dirname, "../../frontend");
app.use(express.static(publicPath, { index: false })); // No servir index automático

app.use("/api/auth", authRouter);
app.use(robosRoutes);

app.get("/", (req, res) => {
  res.sendFile(path.join(publicPath, "login.html"));
});

app.get("/*.html", (req, res, next) => {
  const file = req.path.replace(/^\//, "");
  const publicPages = new Set(["login.html", "registro.html"]);

  if (!publicPages.has(file) && !req.session.userId) {
    return res.redirect("/login.html");
  }
  res.sendFile(path.join(publicPath, file), (err) => {
    if (err) next();
  });
});

app.get("/health", (req, res) => res.json({ ok: true }));

app.use((req, res) => {
  res.status(404).sendFile(path.join(publicPath, "login.html"));
});

const PORT = Number(process.env.PORT || 3000);
const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

server.on("error", (err) => {
  if (err?.code === "EADDRINUSE") {
    console.error(
      `Puerto ${PORT} en uso. Cambia PORT en .env (ej. 3001) y reinicia.`
    );
  } else {
    console.error("Error del servidor:", err);
  }
  process.exit(1);
});

export default app;
