import { DataTypes } from 'sequelize';
import { db } from '../db.js';

export const Partido = db.define(
  'Partido',
  {
    equipoLocal: { type: DataTypes.STRING(60), allowNull: false },
    equipoVisitante: { type: DataTypes.STRING(60), allowNull: false },
    sede: { type: DataTypes.ENUM('UDP', 'USACH'), allowNull: false },
    categoria: { type: DataTypes.ENUM('Masculino', 'Femenino'), allowNull: false },
    fecha: { type: DataTypes.DATEONLY, allowNull: false },
    hora: { type: DataTypes.STRING(10), allowNull: false },
    arbitro: { type: DataTypes.STRING(60), allowNull: false },
    mc: { type: DataTypes.STRING(60), allowNull: false },
    cronometrista: { type: DataTypes.STRING(60), allowNull: false },
  },
  {
    tableName: 'partidos',
    createdAt: 'creadoEn',
    updatedAt: 'actualizadoEn',
  },
);