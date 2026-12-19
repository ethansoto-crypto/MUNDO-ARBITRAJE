import { Op } from 'sequelize';
import { Partido, Usuario, Jugador,Incidencia } from '../modelos/index.js';
import { partidoJSON } from '../utils/serializar.js';

const INCLUIR_RELACIONES = [
  { model: Usuario, as: 'autor' },
  { model: Jugador, as: 'jugadores', through: { attributes: [] } },
];

const COLUMNAS_ORDEN = new Set(['id', 'fecha', 'creadoEn', 'categoria', 'sede']);

export async function obtener(req, res) {
  const partido = await Partido.findByPk(req.params.id, {
    include: INCLUIR_RELACIONES,
  });

  if (!partido) {
    return res.status(404).json({ error: 'El partido no existe o fue eliminado.' });
  }

  res.json({ data: partidoJSON(partido) });
}

export async function listar(req, res) {
  const { q, categoria, sede, autorId, orden = 'creadoEn', dir = 'DESC' } = req.query;
  const pagina = Number(req.query.pagina) || 1;
  const limite = Number(req.query.limite) || 10;

  const where = {};

  if (q) {
    where[Op.or] = [
      { equipoLocal: { [Op.like]: `%${q}%` } },
      { equipoVisitante: { [Op.like]: `%${q}%` } },
      { sede: { [Op.like]: `%${q}%` } },
    ];
  }

  if (categoria) where.categoria = categoria;
  if (sede) where.sede = sede;
  if (autorId) where.autorId = autorId;
  
  const { count, rows } = await Partido.findAndCountAll({
    where,
    include: INCLUIR_RELACIONES,
    order: [[orden, dir]],
    limit: limite,
    offset: (pagina - 1) * limite,
    distinct: true,
  });
  const ids = rows.map((p) => p.id);

  const conteoIncidencias = ids.length
  ? await Incidencia.count({where: {partidoId: ids},group:['partidoId'] })
  :[];

  const incidenciasPorPartido = Object.fromEntries(
    conteoIncidencias.map((c) => [c.partidoId, c.count])
  );
    
  const data = rows.map((p) => ({
      ...partidoJSON(p),
      totalIncidencias: incidenciasPorPartido[p.id] ?? 0,
    }));
  
    res.json({
    data,
    paginacion: {
      total: count,
      pagina,
      limite,
      totalPaginas: Math.ceil(count / limite),
    },
  });
  
  res.json({
    data: rows.map(partidoJSON),
    paginacion: {
      total: count,
      pagina,
      limite,
      totalPaginas: Math.ceil(count / limite),
    },
  });
}

export async function crear(req, res) {
  const { equipoLocal, equipoVisitante, fecha, categoria, sede, jugadoresIds } = req.body;

  if (!equipoLocal || !equipoVisitante) {
    return res.status(400).json({ error: 'Debes indicar equipoLocal y equipoVisitante.' });
  }

  const partido = await Partido.create({
    equipoLocal,
    equipoVisitante,
    fecha,
    categoria,
    sede,
    autorId: req.usuario?.id ?? req.body.autorId,
  });

  if (jugadoresIds?.length) {
    await partido.setJugadores(jugadoresIds);
  }

  const completo = await Partido.findByPk(partido.id, {
    include: INCLUIR_RELACIONES,
  });

  res.status(201).json({ data: partidoJSON(completo) });
}

export async function actualizar(req, res) {
  const partido = req.recurso;
  const { equipoLocal, equipoVisitante, fecha, categoria, sede, jugadoresIds } = req.body;

  await partido.update({ equipoLocal, equipoVisitante, fecha, categoria, sede });

  if (jugadoresIds) {
    await partido.setJugadores(jugadoresIds);
  }

  const completo = await Partido.findByPk(partido.id, {
    include: INCLUIR_RELACIONES,
  });

  res.json({ data: partidoJSON(completo) });
}

export async function eliminar(req, res) {
  const partido = req.recurso;
  await partido.destroy();
  res.status(204).send();
}

export async function listarJugadores(req, res) {
  const partido = await Partido.findByPk(req.params.id);
  if (!partido) {
    return res.status(404).json({ error: 'El partido no existe o fue eliminado.' });
  }

  const jugadores = await partido.getJugadores({ joinTableAttributes: [] });
  return res.json({ data: jugadores });
}

export async function inscribirJugador(req, res) {
  const partido = await Partido.findByPk(req.params.id);
  if (!partido) {
    return res.status(404).json({ error: 'El partido no existe o fue eliminado.' });
  }

  if (partido.autorId !== req.usuario.id && req.usuario.rol !== 'admin') {
    return res.status(403).json({ error: 'No tienes permiso para modificar los jugadores de este partido.' });
  }

  const { jugadorId } = req.body ?? {};
  const jugador = await Jugador.findByPk(jugadorId);
  if (!jugador) {
    return res.status(404).json({ error: 'Este jugador no existe.' });
  }

  if (await partido.hasJugador(jugador)) {
    return res.status(409).json({ error: `${jugador.nombre} ya está inscrito en este partido.` });
  }

  await partido.addJugador(jugador); 
  return res.status(201).json({ data: jugador });
}

export async function quitarJugador(req, res) {
  const partido = await Partido.findByPk(req.params.id);
  if (!partido) {
    return res.status(404).json({ error: 'El partido no existe o fue eliminado.' });
  }

  if (partido.autorId !== req.usuario.id && req.usuario.rol !== 'admin') {
    return res.status(403).json({ error: 'No tienes permiso para quitar jugadores de este partido.' });
  }

  const jugador = await Jugador.findByPk(req.params.jugadorId);
  if (!jugador) {
    return res.status(404).json({ error: 'Este jugador no existe.' });
  }

  await partido.removeJugador(jugador); 
  return res.status(204).end();
}
