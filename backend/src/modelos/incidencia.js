import { DataTypes } from 'sequelize';
import { db } from '../db.js';

export const Incidencia = db.define(
  'Incidencia',
  {
    partidoId: { type: DataTypes.INTEGER, allowNull: false },
    autorId: { type: DataTypes.INTEGER, allowNull: false },
    tipo: { type: DataTypes.STRING(40), allowNull: false },
    minuto: { type: DataTypes.INTEGER, allowNull: true },
    descripcion: { type: DataTypes.STRING(300), allowNull: false },
  },
  {
    tableName: 'incidencias',
    timestamps: true,
    createdAt: 'creadoEn',
    updatedAt: 'actualizadoEn',
  }
);
