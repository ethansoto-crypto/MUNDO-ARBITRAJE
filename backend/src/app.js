import {rutas} from './rutas/index.js';
import { registrarPeticiones } from './middlewares/registro.js';
import express from 'express';
import cors from 'cors';
import { config } from './config.js';


export const app = express();

app.use(registrarPeticiones);


app.use(cors({ origin: config.origenesFrontend }));


app.use(express.json({ limit: '100kb' }));


app.get('/api/salud', (req, res) => {
  res.json({ data: { estado: 'FUNCIONANDO' } });
});

app.use('/api',rutas);
import { rutaNoEncontrada, manejarErrores } from './middlewares/errores.js';

app.use(rutaNoEncontrada);
app.use(manejarErrores);
