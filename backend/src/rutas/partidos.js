import { Router } from 'express';
import * as partidos from '../controladores/partidos.js';
import { autenticar, autenticarOpcional } from '../middlewares/autenticar.js';
import { soloAutorOAdmin } from '../middlewares/permisos.js';
import { Partido } from '../modelos/index.js';

const soloAutorDelPartido = soloAutorOAdmin(Partido, 'el partido');

export const rutasPartidos = Router();

rutasPartidos.get('/', autenticarOpcional, partidos.listar);
rutasPartidos.get('/:id', autenticarOpcional, partidos.obtener);
rutasPartidos.post('/', autenticar, partidos.crear);
rutasPartidos.put('/:id', autenticar, partidos.actualizar);
rutasPartidos.delete('/:id', autenticar, partidos.eliminar);
rutasPartidos.put('/:id', autenticar, soloAutorDelPartido, partidos.actualizar);
rutasPartidos.delete('/:id', autenticar, soloAutorDelPartido, partidos.eliminar);