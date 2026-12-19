import { Router } from 'express';
import * as partidos from '../controladores/partidos.js';
import { autenticar, autenticarOpcional } from '../middlewares/autenticar.js';
import { soloAutorOAdmin } from '../middlewares/permisos.js';
import { Partido } from '../modelos/index.js';
import * as incidencias from '../controladores/incidencias.js';

const soloAutorDelPartido = soloAutorOAdmin(Partido, 'el partido');

export const rutasPartidos = Router();

rutasPartidos.get('/:id/incidencias', incidencias.listarDePartido);
rutasPartidos.post('/:id/incidencias', autenticar, incidencias.crear);
rutasPartidos.get('/:id/jugadores', partidos.listarJugadores);
rutasPartidos.post('/:id/jugadores', autenticar, soloAutorDelPartido, partidos.inscribirJugador);
rutasPartidos.delete('/:id/jugadores/:jugadorId', autenticar, soloAutorDelPartido, partidos.quitarJugador);
rutasPartidos.get('/', autenticarOpcional, partidos.listar);
rutasPartidos.get('/:id', autenticarOpcional, partidos.obtener);
rutasPartidos.post('/', autenticar, partidos.crear);
rutasPartidos.put('/:id', autenticar, soloAutorDelPartido, partidos.actualizar);
rutasPartidos.delete('/:id', autenticar, soloAutorDelPartido, partidos.eliminar);