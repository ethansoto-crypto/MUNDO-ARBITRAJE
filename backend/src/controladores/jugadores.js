import { Jugador } from '../modelos/index.js';

export async function listar(req, res) {
  const jugadores = await Jugador.findAll({ order: [['nombre', 'ASC']] });
  res.json({ data: jugadores });
}