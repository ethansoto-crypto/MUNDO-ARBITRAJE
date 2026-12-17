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