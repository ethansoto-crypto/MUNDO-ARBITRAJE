import { DataTypes } from 'sequelize';
import { db } from '../db.js';

export const Usuario = db.define(
  'Usuario',
  {   nombre: {
      type: DataTypes.STRING(60),
      allowNull: false,
      validate: { len: { args: [2, 60], msg: 'El nombre debe tener entre 2 y 60 caracteres.' } },
    
    },
      usuario: {
      type: DataTypes.STRING(30),
      allowNull: false,
      unique: { msg: 'Ese nombre de usuario ya está en uso.' },
      validate: { is: { args: /^[a-z0-9_]{3,30}$/, msg: 'Usa de 3 a 30 letras minusculas, números o guion bajo.' } },
    },
      passwordHash: { type: DataTypes.STRING, allowNull: false,},

      rol: {
      type: DataTypes.ENUM('mc', 'arbitro', 'cronometrista'),
      allowNull: false,
      defaultValue: 'arbitro',
    },
  },
  {
    tableName: 'usuarios',
    createdAt: 'creadoEn',
    updatedAt: 'actualizadoEn',
    defaultScope: { attributes: { exclude: ['passwordHash'] } },
    scopes: { conPassword: { attributes: { include: ['passwordHash'] } } },
  },
);