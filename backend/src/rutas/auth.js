import { Router } from 'express';
import * as auth from '../controladores/auth.js';
import { autenticar } from '../middlewares/autenticar.js';

export const rutasAuth = Router();

rutasAuth.post('/registro', auth.registrar);
rutasAuth.post('/login', auth.iniciarSesion);
rutasAuth.post('/logout', auth.cerrarSesion);
rutasAuth.get('/yo', autenticar, auth.yo);