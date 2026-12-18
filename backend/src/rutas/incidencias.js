import { Router } from 'express';
import * as incidencias from '../controladores/incidencias.js';
import { autenticar } from '../middlewares/autenticar.js';
import { soloAutorOAdmin } from '../middlewares/permisos.js';
import { Incidencia } from '../modelos/index.js';

export const rutasIncidencias = Router();
const soloAutorDeLaIncidencia = soloAutorOAdmin(Incidencia, 'la incidencia');

rutasIncidencias.get('/:id', incidencias.obtener);
rutasIncidencias.put('/:id', autenticar, soloAutorDeLaIncidencia, incidencias.actualizar);
rutasIncidencias.delete('/:id', autenticar, soloAutorDeLaIncidencia, incidencias.eliminar);
