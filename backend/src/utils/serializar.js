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

export function incidenciaJSON(incidencia) {
  const data = incidencia.toJSON ? incidencia.toJSON() : incidencia;
  return {
    id: data.id,
    partidoId: data.partidoId,
    autorId: data.autorId,
    tipo: data.tipo,
    minuto: data.minuto,
    descripcion: data.descripcion,
    creadoEn: data.creadoEn,
    actualizadoEn: data.actualizadoEn,
    autor: data.autor
      ? {
          id: data.autor.id,
          nombre: data.autor.nombre,
          usuario: data.autor.usuario,
          rol: data.autor.rol,
        }
      : undefined,
  };
}