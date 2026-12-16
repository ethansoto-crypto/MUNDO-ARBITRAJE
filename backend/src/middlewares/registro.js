// backend/src/middlewares/registro.js
export function registrarPeticiones(req, res, next) {
  const inicio = Date.now();
  // 'finish' se emite cuando ya se envió la respuesta: ahí se conoce el código de estado
  res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} (${Date.now() - inicio} ms)`);
  });
  next();
}