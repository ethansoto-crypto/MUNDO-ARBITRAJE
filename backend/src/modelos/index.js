import {Usuario} from './usuario.js';
import {Partido} from './partido.js';
import {Jugador} from './jugador.js';

Usuario.hasMany(Partido, {foreignKey: {name: 'autorId', allowNull: false }, as: 'partidos', onDelete: 'CASCADE'});
Partido.belongsTo(Usuario, {foreignKey: {name: 'autorId', allowNull: false }, as: 'autor'});
Partido.belongsToMany(Jugador, { through:'partidoJugadores', as:'jugadores'});
Jugador.belongsToMany(Partido, {through: 'partidoJugadores', as:'partidos'});

export { Usuario, Partido, Jugador};