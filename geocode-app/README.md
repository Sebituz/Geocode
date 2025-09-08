# GEOCODE (Full-Stack Demo)

## Requisitos
- Node.js 18+
- MySQL 8 (o 5.7)

## Pasos rápidos
1) Crear BD y tabla:
   - Abrir `backend/schema.sql` en MySQL Workbench y ejecutarlo.

2) Configurar variables de entorno:
   - Copiar `backend/.env.example` a `backend/.env` y ajustar credenciales de MySQL.

3) Instalar dependencias y arrancar servidor:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   Abre http://localhost:3000

4) Flujo:
   - Registro en `/registro.html`
   - Login en `/login.html`
   - Redirección a `index.html` (menú).

*Este proyecto sirve los archivos del frontend directamente desde Express.*
