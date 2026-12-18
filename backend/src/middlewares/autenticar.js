import { verificarToken } from '../utils/token.js';

export function autenticar(req, res, next) {
  const encabezado = req.headers.authorization || '';
  const [esquema, token] = encabezado.split(' ');

  if (esquema !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  try {
    const payload = verificarToken(token);
    req.usuario = { id: payload.sub, rol: payload.rol };
    return next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido o expirado' });
  }
}

export function autenticarOpcional(req, res, next) {
  const encabezado = req.headers.authorization || '';
  if (!encabezado) return next();

  const [esquema, token] = encabezado.split(' ');
  if (esquema !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  try {
    const payload = verificarToken(token);
    req.usuario = { id: payload.sub, rol: payload.rol };
    return next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido o expirado' });
  }
}