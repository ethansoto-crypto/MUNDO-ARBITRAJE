import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { Sequelize } from 'sequelize';
import { config } from './config.js';

const archivo = resolve(import.meta.dirname, '..', config.dbArchivo);
mkdirSync(dirname(archivo), { recursive: true });

export const db = new Sequelize({
  dialect: 'sqlite',
  storage: archivo,
  logging: console.log,
});