import jwt from 'jsonwebtoken';

const SECRETO = process.env.JWT_SECRETO || 'secreto-de-desarrollo-cambiar-en-produccion';
const EXPIRA = process.env.JWT_EXPIRA || '2h';

export function firmarToken(usuario) {
  return jwt.sign({ sub: usuario.id, rol: usuario.rol }, SECRETO, { expiresIn: EXPIRA });
}

export function verificarToken(token) {
  return jwt.verify(token, SECRETO);
}