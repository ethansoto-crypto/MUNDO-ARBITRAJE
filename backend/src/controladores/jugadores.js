import { Jugador } from '../modelos/index.js';

export async function listar(req, res) {
  const jugadores = await Jugador.findAll({ order: [['nombre', 'ASC']] });
  res.json({ data: jugadores });
}

export async function crear(req, res) {
  const { nombre, numero, equipo, titular = true, habilitado = true } = req.body ?? {};
  if (!nombre || !numero || !equipo) {
    return res.status(400).json({ error: 'Debes indicar nombre, numero y equipo.' });
  }
  const jugador = await Jugador.create({
    nombre: String(nombre).trim(),
    numero: String(numero).trim(),
    equipo,
    titular: Boolean(titular),
    habilitado: habilitado !== false,
  });
  res.status(201).json({ data: jugador });
}
