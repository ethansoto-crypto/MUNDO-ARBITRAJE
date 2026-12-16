import { registrarPeticiones } from './middlewares/registro.js';
import express from 'express';
import cors from 'cors';
import { config } from './config.js';

export const app = express();

app.use(registrarPeticiones);

// 1. CORS: solo el frontend puede llamar a la API desde el navegador
app.use(cors({ origin: config.origenesFrontend }));

// 2. Convierte el cuerpo JSON de cada petición en req.body
app.use(express.json({ limit: '100kb' }));

// 3. Ruta temporal para comprobar que todo funciona (se borra en el capítulo 2)
app.get('/api/salud', (req, res) => {
  res.json({ data: { estado: 'FUNCIONANDO' } });
});

// al final de backend/src/app.js
import { rutaNoEncontrada, manejarErrores } from './middlewares/errores.js';

app.use(rutaNoEncontrada);
app.use(manejarErrores);
