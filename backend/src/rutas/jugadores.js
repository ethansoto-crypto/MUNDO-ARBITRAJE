import { Router } from 'express';
import * as jugadores from '../controladores/jugadores.js';

export const rutasJugadores = Router();
rutasJugadores.get('/', jugadores.listar);