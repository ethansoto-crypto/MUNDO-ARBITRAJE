export function usuarioPublico(usuario) { 
  const { id, nombre, usuario: nombreUsuario, bio, rol, creadoEn } = usuario;
  return { id, nombre, usuario: nombreUsuario, bio, rol, creadoEn };
}

export function usuarioPrivado(usuario) { 
  return { ...usuarioPublico(usuario), email: usuario.email };
}

export function partidoJSON(partido) {
  const { autor, jugadores, ...campos } = partido.get({ plain: true });

  return {
    ...campos,
    autor: autor ? usuarioPublico(autor) : null,
    jugadores: jugadores ?? [],
  };
}