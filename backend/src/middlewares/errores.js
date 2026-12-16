// backend/src/middlewares/errores.js
export function rutaNoEncontrada(req, res) {
  res.status(404).json({ error: `No existe la ruta ${req.method} ${req.path}.` });
}

// Express reconoce un manejador de errores porque recibe 4 parámetros.
// Aunque `next` no se use, tiene que estar en la firma.
export function manejarErrores(err, req, res, next) {
  // express.json() no pudo leer el cuerpo: el JSON viene mal escrito → 400
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'El cuerpo de la petición no es un JSON válido.' });
  }

  // Error inesperado: el detalle va a la terminal, NUNCA a la respuesta.
  console.error(err);
  res.status(500).json({ error: 'Ocurrió un error inesperado. Intenta de nuevo.' });
}