import { Router } from 'express';
import { rutasAuth } from './auth.js';
import { rutasJugadores } from './jugadores.js';
import { rutasPartidos } from './partidos.js';
import { rutasIncidencias } from './incidencias.js';

export const rutas = Router();

rutas.use('/incidencias', rutasIncidencias);
rutas.use('/auth', rutasAuth);
rutas.use('/jugadores', rutasJugadores);
rutas.use('/partidos', rutasPartidos);