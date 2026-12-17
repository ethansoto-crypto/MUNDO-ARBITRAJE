import { Router } from 'express';
import { rutasAuth } from './auth.js';

export const rutas = Router();
rutas.use('/auth', rutasAuth);