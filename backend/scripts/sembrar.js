import { db } from '../src/db.js';
import '../src/modelos/index.js';

try {
  await db.sync({ alter: true });
  console.log('✅ Tablas creadas/sincronizadas en SQLite.');
} catch (error) {
  console.error('❌ Error al sembrar la base de datos:', error);
} finally {
  await db.close();
}