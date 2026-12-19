import { obtenerPlanilla, guardarPlanilla } from './Api.js';

if (!localStorage.getItem('sesion_activa')) {
  window.location.href = './index.html';
}

function obtenerClavePlantilla(nombreEquipo, categoria) {
  const eq = (nombreEquipo || '').trim().toUpperCase();
  const cat = (categoria || '').trim().toUpperCase();
  return `plantilla_${eq}_${cat}`;
}

function guardarPlantillaEquipo(nombreEquipo, categoria, jugadores) {
  if (!nombreEquipo || !Array.isArray(jugadores) || jugadores.length === 0) return;
  const clave = obtenerClavePlantilla(nombreEquipo, categoria);
  const copia = jugadores.map((j) => ({
    numero: j.numero ?? '',
    nombre: j.nombre ?? '',
    capitan: Boolean(j.capitan),
    titular: Boolean(j.titular),
    habilitado: j.habilitado ?? true,
  }));
  localStorage.setItem(clave, JSON.stringify(copia));
}

function cargarPlantillaEquipo(nombreEquipo, categoria, bando) {
  if (!nombreEquipo) return [];
  const clave = obtenerClavePlantilla(nombreEquipo, categoria);
  const guardados = JSON.parse(localStorage.getItem(clave) || '[]');
  return guardados.map((j, idx) => ({
    id: `tmp-${bando}-${Date.now()}-${idx}`,
    equipo: bando,
    numero: j.numero ?? '',
    nombre: j.nombre ?? '',
    capitan: Boolean(j.capitan),
    titular: Boolean(j.titular),
    habilitado: j.habilitado ?? true,
  }));
}

const componentePlanilla = () => ({
  cargando: true,
  error: '',
  guardando: false,
  categoria: '',
  local: { nombre: '', entrenador: '', jugadores: [] },
  visita: { nombre: '', entrenador: '', jugadores: [] },

  async init() {
    await this.cargarDatos();
  },

  aplicarEquiposDesdeURL() {
    const params = new URLSearchParams(window.location.search);
    const localParam = params.get('local');
    const visitaParam = params.get('visita');
    const catParam = params.get('categoria');

    if (localParam) {
      this.local.nombre = localParam;
    }
    if (visitaParam) {
      this.visita.nombre = visitaParam;
    }
    if (catParam) {
      this.categoria = catParam;
    }
  },

  async cargarDatos(forzarError = false) {
    this.cargando = true;
    this.error = '';

    try {
      if (forzarError) {
        this.error = 'Error simulado de carga.';
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const partidoId = params.get('id') || 1;
      const res = await obtenerPlanilla(partidoId);

      if (!res.ok) {
        this.error = res.error;
        return;
      }

      this.local = res.data.local;
      this.visita = res.data.visita;
      this.aplicarEquiposDesdeURL();

      if (!this.local.jugadores || this.local.jugadores.length === 0) {
        const prevLocal = cargarPlantillaEquipo(this.local.nombre, this.categoria, 'local');
        if (prevLocal.length > 0) {
          this.local.jugadores = prevLocal;
        }
      }

      if (!this.visita.jugadores || this.visita.jugadores.length === 0) {
        const prevVisita = cargarPlantillaEquipo(this.visita.nombre, this.categoria, 'visita');
        if (prevVisita.length > 0) {
          this.visita.jugadores = prevVisita;
        }
      }
    } catch (err) {
      this.error = 'Error inesperado al cargar los datos.';
      console.error(err);
    } finally {
      this.cargando = false;
    }
  },

  agregarJugador(bando) {
    this[bando].jugadores.push({
      id: 'tmp-' + Date.now(),
      equipo: bando,
      numero: '',
      nombre: '',
      capitan: false,
      titular: false,
      habilitado: true,
    });
  },

  seleccionarCapitan(bando, id) {
    this[bando].jugadores.forEach((j) => {
      j.capitan = j.id === id;
    });
  },

  eliminarJugador(bando, id) {
    if (confirm('¿Seguro que deseas quitar este jugador de la planilla?')) {
      this[bando].jugadores = this[bando].jugadores.filter((j) => j.id !== id);
    }
  },

  async iniciarPartido() {
    this.guardando = true;
    const params = new URLSearchParams(window.location.search);
    const partidoId = params.get('id') || 1;
    const categoria = this.categoria || params.get('categoria') || '';

    guardarPlantillaEquipo(this.local.nombre, categoria, this.local.jugadores);
    guardarPlantillaEquipo(this.visita.nombre, categoria, this.visita.jugadores);

    await guardarPlanilla({ local: this.local, visita: this.visita }, partidoId);
    this.guardando = false;
    window.location.href = `./Iniciar_partido.html?id=${partidoId}`;
  },
});

if (window.Alpine) {
  window.Alpine.data('planillaEquipos', componentePlanilla);
} else {
  document.addEventListener('alpine:init', () => {
    window.Alpine.data('planillaEquipos', componentePlanilla);
  });
}
