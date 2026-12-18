import { Router } from 'express';
import { rutasAuth } from './auth.js';
import { rutasJugadores } from './jugadores.js';

export const rutas = Router();
rutas.use('/auth', rutasAuth);
rutas.use('/jugadores', rutasJugadores);