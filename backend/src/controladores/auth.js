import bcrypt from 'bcryptjs';
import { Usuario } from '../modelos/index.js';
import { firmarToken } from '../utils/token.js';
import { usuarioPrivado } from '../utils/serializar.js';
import { limpiarRegistro, validarRegistro } from '../utils/validacion.js';

export async function registrar(req, res) {
    
  const datos = limpiarRegistro(req.body ?? {});
  const errores = validarRegistro(datos);
  if (errores) return res.status(422).json({ error: 'Revisa los datos del formulario.', errores });

  const existente = await Usuario.findOne({ where: { usuario: datos.usuario } });
  if (existente) {
    return res.status(409).json({
      error: 'Ya existe una cuenta con esos datos.',
      errores: { usuario: 'Ese nombre de usuario ya está en uso.' },
    });
  }

  const { password, ...resto } = datos;
  const usuario = await Usuario.create({ ...resto, passwordHash: await bcrypt.hash(password, 10) });

  res.status(201).json({ data: { token: firmarToken(usuario), usuario: usuarioPrivado(usuario) } });
}

export async function iniciarSesion(req, res) {
  const { usuario: nombreUsuario, password } = limpiarRegistro(req.body ?? {});
  if (!nombreUsuario || !password) {
    return res.status(422).json({ error: 'Ingresa tu usuario y contraseña.' });
  }

  const usuario = await Usuario.scope('conPassword').findOne({ where: { usuario: nombreUsuario } });
  const coincide = usuario ? await bcrypt.compare(password, usuario.passwordHash) : false;

  if (!coincide) return res.status(401).json({ error: 'Usuario o contraseña incorrectos.' });

  res.json({ data: { token: firmarToken(usuario), usuario: usuarioPrivado(usuario) } });
}

export function yo(req, res) {
  res.json({ data: usuarioPrivado(req.usuario) });
}

export function cerrarSesion(req, res) {
  res.status(204).end();
}