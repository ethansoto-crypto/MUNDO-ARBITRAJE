import { Router } from 'express';
import * as jugadores from '../controladores/jugadores.js';
import { autenticar } from '../middlewares/autenticar.js';

export const rutasJugadores = Router();
rutasJugadores.get('/', jugadores.listar);
rutasJugadores.post('/', autenticar, jugadores.crear);