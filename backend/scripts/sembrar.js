import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import bcrypt from 'bcryptjs';
import { db } from '../src/db.js';
import { Usuario, Partido, Jugador } from '../src/modelos/index.js';

const CARPETA_MOCKS = resolve(import.meta.dirname, '..', '..', 'public', 'mocks');

async function leerJSON(nombre) {
  const texto = await readFile(resolve(CARPETA_MOCKS, `${nombre}.json`), 'utf8');
  return JSON.parse(texto);
}

const [usuarios, partidos, jugadores] = await Promise.all(
  ['Usuarios', 'Partidos', 'Jugadores'].map(leerJSON),
);

await db.sync({ force: true });

const usuariosConHash = await Promise.all(
  usuarios.map(async ({ clave, ...usuario }) => ({
    ...usuario,
    passwordHash: await bcrypt.hash(clave, 10),
  })),
);

await Usuario.bulkCreate(usuariosConHash);
const jugadoresCreados = await Jugador.bulkCreate(jugadores);
const partidosCreados = await Partido.bulkCreate(partidos);

if (partidosCreados.length > 0 && jugadoresCreados.length > 0) {
  await partidosCreados[0].addJugadores(jugadoresCreados);
}

console.table({
  usuarios: await Usuario.count(),
  partidos: await Partido.count(),
  jugadores: await Jugador.count(),
});

await db.close();
