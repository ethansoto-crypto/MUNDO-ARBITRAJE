import { DataTypes } from 'sequelize';
import { db } from '../db.js';

export const Jugador = db.define(
  'Jugador',
  {
    equipo: { type: DataTypes.ENUM('local', 'visita'), allowNull: false },
    numero: { type: DataTypes.STRING(5), allowNull: false },
    nombre: { type: DataTypes.STRING(60), allowNull: false },
    titular: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    habilitado: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  },
  {
    tableName: 'jugadores',
    createdAt: 'creadoEn',
    updatedAt: 'actualizadoEn',
  },
);