import { UniqueConstraintError, ForeignKeyConstraintError } from 'sequelize';

export function rutaNoEncontrada(req, res) {
  res.status(404).json({ error: `No existe la ruta ${req.method} ${req.path}.` });
}
export function manejarErrores(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'El cuerpo de la petición no es un JSON válido.' });
  }
if (err instanceof UniqueConstraintError) {
    return res.status(409).json({ error: 'Ya existe un registro con esos datos.', errores: erroresPorCampo(err) });
  }
if (err instanceof ForeignKeyConstraintError) {
    return res.status(422).json({ error: 'Los datos hacen referencia a algo que no existe.' });
  }
  console.error(err);
  res.status(500).json({ error: 'Ocurrió un error inesperado. Intenta de nuevo.' });
}
function erroresPorCampo(err) {
  return Object.fromEntries(err.errors.map((e) => [e.path, e.message]));
}