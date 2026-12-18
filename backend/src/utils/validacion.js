const NOMBRE_USUARIO = /^[a-z0-9_]{3,30}$/;

const esTexto = (valor, min, max) => typeof valor === 'string' && valor.length >= min && valor.length <= max;
const texto = (valor) => (typeof valor === 'string' ? valor.trim() : '');
const resultado = (errores) => (Object.keys(errores).length > 0 ? errores : null);

export function limpiarRegistro(cuerpo) {
  return {
    nombre: texto(cuerpo.nombre),
    usuario: texto(cuerpo.usuario).toLowerCase(),
    password: typeof cuerpo.password === 'string' ? cuerpo.password : '',
  };
}

export function validarRegistro(datos) {
  const errores = {};
  if (!esTexto(datos.nombre, 2, 60)) errores.nombre = 'El nombre debe tener entre 2 y 60 caracteres.';
  if (!NOMBRE_USUARIO.test(datos.usuario)) errores.usuario = 'Usa de 3 a 30 letras minúsculas, números o guion bajo.';
  if (datos.password.length < 6) errores.password = 'La contraseña debe tener al menos 6 caracteres.';
  return resultado(errores);
}

const TIPOS_INCIDENCIA = new Set(['falta_personal','falta_tecnica','falta_antideportiva','tiempo_muerto','suspension','observacion',]);

export function limpiarIncidencia(body = {}) {
  return {
    tipo: String(body.tipo ?? '').trim().toLowerCase(),
    minuto: body.minuto === '' || body.minuto == null ? null : Number(body.minuto),
    descripcion: String(body.descripcion ?? '').trim(),
  };
}

export function validarIncidencia(datos) {
  const errores = {};
  if (!TIPOS_INCIDENCIA.has(datos.tipo)) {
    errores.tipo =
      'Tipo inválido (falta_personal, falta_tecnica, falta_antideportiva, tiempo_muerto, suspension u observacion).';
  }
  if (datos.minuto !== null && (!Number.isInteger(datos.minuto) || datos.minuto < 0 || datos.minuto > 80)) {
    errores.minuto = 'El minuto debe ser un entero entre 0 y 80.';
  }
  if (!datos.descripcion || datos.descripcion.length < 3) {
    errores.descripcion = 'Escribe una descripción de al menos 3 caracteres.';
  }
  return Object.keys(errores).length ? errores : null;
}
