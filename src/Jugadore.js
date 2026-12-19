import { obtenerPlanilla, guardarPlanilla } from './Api.js';


if (!localStorage.getItem('sesion_activa')) {
  window.location.href = './index.html';
}

const componentePlanilla = () => ({
  cargando: true,
  error: '',
  guardando: false,
  local: { nombre: '', entrenador: '', jugadores: [] },
  visita: { nombre: '', entrenador: '', jugadores: [] },

  async init() {
    await this.cargarDatos();
  },

  aplicarEquiposDesdeURL() {
    const params = new URLSearchParams(window.location.search);
    const localParam = params.get('local');
    const visitaParam = params.get('visita');

    if (localParam) {
      this.local.nombre = localParam;
    }
    if (visitaParam) {
      this.visita.nombre = visitaParam;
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

  seleccionarCapitan(bando,id){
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
  await guardarPlanilla({ local: this.local, visita: this.visita }, partidoId);
  this.guardando = false;
  window.location.href = `./Iniciar_partido.html?id=${partidoId}`;
}
});

if (window.Alpine) {
  window.Alpine.data('planillaEquipos', componentePlanilla);
} else {
  document.addEventListener('alpine:init', () => {
    window.Alpine.data('planillaEquipos', componentePlanilla);
  });
}