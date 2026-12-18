import {Usuario} from './usuario.js';
import {Partido} from './partido.js';
import {Jugador} from './jugador.js';
import { Incidencia } from './incidencia.js';

Partido.hasMany(Incidencia, { foreignKey: 'partidoId', as: 'incidencias' });
Incidencia.belongsTo(Partido, { foreignKey: 'partidoId', as: 'partido' });

Usuario.hasMany(Incidencia, { foreignKey: 'autorId', as: 'incidencias' });
Incidencia.belongsTo(Usuario, { foreignKey: 'autorId', as: 'autor' });

Usuario.hasMany(Partido, {foreignKey: {name: 'autorId', allowNull: false }, as: 'partidos', onDelete: 'CASCADE'});
Partido.belongsTo(Usuario, {foreignKey: {name: 'autorId', allowNull: false }, as: 'autor'});
Partido.belongsToMany(Jugador, { through:'partidoJugadores', as:'jugadores'});
Jugador.belongsToMany(Partido, {through: 'partidoJugadores', as:'partidos'});

export { Usuario, Partido, Jugador};

export { db, Usuario, Partido, Jugador, Incidencia };