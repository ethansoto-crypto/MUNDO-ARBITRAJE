const BASE = (import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api').replace(/\/$/, '');

function consulta(filtros = {}) {
  const limpios = Object.entries(filtros).filter(
    ([, valor]) => valor !== undefined && valor !== null && valor !== ''
  );
  const texto = new URLSearchParams(limpios).toString();
  return texto ? `?${texto}` : '';
}

async function pedir(metodo, ruta, cuerpo) {
  const token = localStorage.getItem('token');
  const headers = {};
  if (cuerpo !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(BASE + ruta, {
      method: metodo,
      headers,
      body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
    });
    const json = res.status === 204 ? null : await res.json().catch(() => null);

    if (res.status === 401 && token) {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario_activo');
      localStorage.removeItem('sesion_activa');
      window.dispatchEvent(new CustomEvent('sesion-expirada'));
    }

    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        data: null,
        error: json?.error ?? `Error ${res.status}`,
        ...(json?.errores && { errores: json.errores }),
      };
    }

    return {
      ok: true,
      status: res.status,
      data: json?.data ?? null,
      error: null,
      ...(json?.paginacion && { paginacion: json.paginacion }),
    };
  } catch {
    return { ok: false, status: 0, data: null, error: 'No hay conexión con el servidor.' };
  }
}

export const api = {
  auth: {
    login: (credenciales) => pedir('POST', '/auth/login', credenciales),
    registro: (datos) => pedir('POST', '/auth/registro', datos),
    yo: () => pedir('GET', '/auth/yo'),
  },
  partidos: {
    listar: (filtros) => pedir('GET', `/partidos${consulta(filtros)}`),
    obtener: (id) => pedir('GET', `/partidos/${id}`),
    crear: (datos) => pedir('POST', '/partidos', datos),
    actualizar: (id, datos) => pedir('PUT', `/partidos/${id}`, datos),
    eliminar: (id) => pedir('DELETE', `/partidos/${id}`),
    listarJugadores: (id) => pedir('GET', `/partidos/${id}/jugadores`),
    inscribirJugador: (id, jugadorId) => pedir('POST', `/partidos/${id}/jugadores`, { jugadorId }),
    quitarJugador: (id, jugadorId) => pedir('DELETE', `/partidos/${id}/jugadores/${jugadorId}`),
  },
  jugadores: {
  listar: () => pedir('GET', '/jugadores'),
  crear: (datos) => pedir('POST', '/jugadores', datos),
  },

};

export async function registrarUsuario(nuevoUsuario) {
  const res = await api.auth.registro({
    nombre: nuevoUsuario.nombre || nuevoUsuario.usuario,
    usuario: nuevoUsuario.usuario,
    password: nuevoUsuario.password || nuevoUsuario.clave,
  });

  if (res.ok && res.data) {
    if (res.data.token) localStorage.setItem('token', res.data.token);
    const usuario = res.data.usuario ?? res.data;
    localStorage.setItem('usuario_activo', JSON.stringify(usuario));
    localStorage.setItem('sesion_activa', JSON.stringify(usuario));
  }
  return res;
}

export async function iniciarSesion(usuarioIngresado, claveIngresada) {
  const res = await api.auth.login({
    usuario: usuarioIngresado,
    password: claveIngresada,
  });

  if (res.ok && res.data) {
    if (res.data.token) localStorage.setItem('token', res.data.token);
    const usuario = res.data.usuario ?? res.data;
    localStorage.setItem('usuario_activo', JSON.stringify(usuario));
    localStorage.setItem('sesion_activa', JSON.stringify(usuario));
    return { ok: true, status: res.status, data: usuario };
  }
  return res;
}

export async function obtenerPartidos(filtros = {}) {
  return api.partidos.listar(filtros);
}
export async function obtenerPlanilla(partidoId = 1) {
  const idValido = partidoId && partidoId !== 'false' ? partidoId : 1;
  const [resPartido, resJugadores] = await Promise.all([
    api.partidos.obtener(idValido),
    api.partidos.listarJugadores(idValido),
  ]);

  if (!resJugadores.ok) return resJugadores;

  const partido = resPartido.ok ? resPartido.data : null;
  const todos = resJugadores.data ?? [];

  return {
    ok: true,
    status: resJugadores.status,
    data: {
      local: {
        nombre: partido?.equipoLocal || 'Equipo Local',
        entrenador: '',
        jugadores: todos.filter((j) => j.equipo === 'local'),
      },
      visita: {
        nombre: partido?.equipoVisitante || 'Equipo Visita',
        entrenador: '',
        jugadores: todos.filter((j) => j.equipo === 'visita'),
      },
    },
  };
}


export async function guardarPlanilla(datosPlanilla, partidoId = 1) {
  const idValido = partidoId && partidoId !== 'false' ? partidoId : 1;
  const todos = [
    ...(datosPlanilla?.local?.jugadores ?? []),
    ...(datosPlanilla?.visita?.jugadores ?? []),
  ];

  for (const jugador of todos) {
    if (!jugador?.nombre?.trim() || !String(jugador?.numero ?? '').trim()) continue;

    let jugadorId = jugador.id;

    // Si es un jugador nuevo (id temporal), créalo primero en SQLite
    if (!jugadorId || String(jugadorId).startsWith('tmp-')) {
      const creado = await api.jugadores.crear({
        nombre: jugador.nombre,
        numero: jugador.numero,
        equipo: jugador.equipo,
        titular: Boolean(jugador.titular),
        habilitado: jugador.habilitado !== false,
      });
      if (creado.ok && creado.data?.id) {
        jugadorId = creado.data.id;
      }
    }

    if (jugadorId && !String(jugadorId).startsWith('tmp-')) {
      await api.partidos.inscribirJugador(idValido, jugadorId);
    }
  }

  return { ok: true, status: 200, data: datosPlanilla };
}
