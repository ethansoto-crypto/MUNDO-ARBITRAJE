import { Partido, Usuario, Jugador } from '../modelos/index.js';
import { partidoJSON } from '../utils/serializar.js';

const INCLUIR_RELACIONES = [
  { model: Usuario, as: 'autor' },
  { model: Jugador, as: 'jugadores', through: { attributes: [] } },
];

export async function obtener(req, res) {
  const partido = await Partido.findByPk(req.params.id, {
    include: INCLUIR_RELACIONES,
  });

  if (!partido) {
    return res.status(404).json({ error: 'El partido no existe o fue eliminado.' });
  }

  res.json({ data: partidoJSON(partido) });
}
