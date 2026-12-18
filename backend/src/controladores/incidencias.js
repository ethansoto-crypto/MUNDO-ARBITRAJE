import { Incidencia, Partido, Usuario } from '../modelos/index.js';
import { limpiarIncidencia, validarIncidencia } from '../utils/validacion.js';
import { incidenciaJSON } from '../utils/serializar.js';

const INCLUIR_AUTOR = [{ model: Usuario, as: 'autor', attributes: ['id', 'nombre', 'usuario', 'rol'] }];

export async function listarDePartido(req, res) {
  const partido = await Partido.findByPk(req.params.id, { attributes: ['id'] });
  if (!partido) return res.status(404).json({ error: 'El partido no existe o fue eliminado.' });

  const filas = await Incidencia.findAll({
    where: { partidoId: partido.id },
    include: INCLUIR_AUTOR,
    order: [['creadoEn', 'DESC']],
  });
  res.json({ data: filas.map(incidenciaJSON) });
}

export async function crear(req, res) {
  const partido = await Partido.findByPk(req.params.id, { attributes: ['id'] });
  if (!partido) return res.status(404).json({ error: 'El partido no existe o fue eliminado.' });

  const datos = limpiarIncidencia(req.body ?? {});
  const errores = validarIncidencia(datos);
  if (errores) return res.status(422).json({ error: 'Revisa la incidencia.', errores });

  const incidencia = await Incidencia.create({
    ...datos,
    partidoId: partido.id,
    autorId: req.usuario.id,
  });
  await incidencia.reload({ include: INCLUIR_AUTOR });
  res.status(201).json({ data: incidenciaJSON(incidencia) });
}

export async function obtener(req, res) {
  const incidencia = await Incidencia.findByPk(req.params.id, { include: INCLUIR_AUTOR });
  if (!incidencia) return res.status(404).json({ error: 'La incidencia no existe o fue eliminada.' });
  res.json({ data: incidenciaJSON(incidencia) });
}

export async function actualizar(req, res) {
  const datos = limpiarIncidencia(req.body ?? {});
  const errores = validarIncidencia(datos);
  if (errores) return res.status(422).json({ error: 'Revisa la incidencia.', errores });

  await req.recurso.update(datos);
  await req.recurso.reload({ include: INCLUIR_AUTOR });
  res.json({ data: incidenciaJSON(req.recurso) });
}

export async function eliminar(req, res) {
  await req.recurso.destroy();
  res.status(204).end();
}
