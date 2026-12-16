const obligatorias = ['JWT_SECRETO', 'ORIGEN_FRONTEND'];
const faltantes = obligatorias.filter((nombre) => !process.env[nombre]);

if (faltantes.length > 0) {
  console.error(`Faltan variables de entorno: ${faltantes.join(', ')}.`);
  console.error('¿Copiaste .env.example como .env? (cp .env.example .env)');
  process.exit(1);
}

export const config = {
  puerto: Number(process.env.PUERTO) || 3000,
  jwtSecreto: process.env.JWT_SECRETO,
  jwtExpira: process.env.JWT_EXPIRA || '2h',
  // "http://localhost:5173,http://127.0.0.1:5173" → ['http://localhost:5173', 'http://127.0.0.1:5173']
  origenesFrontend: process.env.ORIGEN_FRONTEND.split(',').map((origen) => origen.trim()),
  dbArchivo: process.env.DB_ARCHIVO || 'datos/app.sqlite',
};