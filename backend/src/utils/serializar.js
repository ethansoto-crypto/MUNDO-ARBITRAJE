export function usuarioPublico(usuario) { 
  const { id, nombre, usuario: nombreUsuario, bio, rol, creadoEn } = usuario;
  return { id, nombre, usuario: nombreUsuario, bio, rol, creadoEn };
}

export function usuarioPrivado(usuario) { 
  return { ...usuarioPublico(usuario), email: usuario.email };
}