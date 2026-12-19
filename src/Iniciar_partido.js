import { obtenerPlanilla } from './Api.js';

if (!localStorage.getItem('sesion_activa')) {
  window.location.href = './index.html';
}

const componenteTablero = () => ({
  cargando: true,
  nombreLocal: 'LOCAL',
  nombreVisita: 'VISITA',
  titularesLocal: [],
  titularesVisita: [],
  jugadorSeleccionado: null,
  menuOtrasFaltas: false,
  menuTirosLibres: false,
  prorrogaEvaluada: false,
  avisoProrroga: '',

  faltasLocal: 0,
  faltasVisita: 0,
  puntosLocal: 0,
  puntosVisita: 0,
  periodo: 1,

  posesionCorta: 14,
  posesionLarga: 24,
  posesion: 24,
  relojPosesion: null,

  minutos: 12,
  minutosIniciales: 12,
  segundos: 0,
  segundosIniciales: 0,
  reloj: null,
  editando: false,
  configurandoColores: false,
  colorLocal: '#e8631c',
  colorVisita: '#e8631c',
  coloresBase:[
    { nombre: 'Rojo', hex: '#ef4444' },
    { nombre: 'Rosado', hex: '#ec4899' },
    { nombre: 'Amarillo', hex: '#eab308' },
    { nombre: 'Azul', hex: '#2563eb' },
    { nombre: 'Celeste', hex: '#38bdf8' },
    { nombre: 'Negro', hex: '#18181b' },
    { nombre: 'Blanco', hex: '#ffffff' },
    { nombre: 'Verde', hex: '#22c55e' },
    { nombre: 'Morado', hex: '#a855f7' },
    { nombre: 'Naranjo', hex: '#e8631c' },
    { nombre: 'Café', hex: '#78350f' },
  ],

  get minutosFormateados() {
    return this.minutos < 10 ? '0' + this.minutos : this.minutos;
  },

  get segundosFormateados() {
    return this.segundos < 10 ? '0' + this.segundos : this.segundos;
  },

  async init() {
    try {
      const params = new URLSearchParams(window.location.search);
      const partidoId = params.get('id') || 1;
      const res = await obtenerPlanilla(partidoId);

      if (res.ok && res.data) {
        const { local, visita } = res.data;
          this.nombreLocal = params.get('local') || local.nombre?.trim() || 'LOCAL';
          this.nombreVisita = params.get('visita') || visita.nombre?.trim() || 'VISITA';

        const titL = (local.jugadores || []).filter((j) => j.titular && j.habilitado);
        const titV = (visita.jugadores || []).filter((j) => j.titular && j.habilitado);

        this.titularesLocal = (titL.length > 0 ? titL : local.jugadores || [])
          .slice(0, 5)
          .map((j) => ({ ...j, puntos: 0, faltas: 0 }));

        this.titularesVisita = (titV.length > 0 ? titV : visita.jugadores || [])
          .slice(0, 5)
          .map((j) => ({ ...j, puntos: 0, faltas: 0 }));
      }
    } catch (err) {
      console.error('Error al cargar los equipos en el tablero:', err);
    } finally {
      this.completarCasillas();
      this.cargando = false;
    }
  },

  completarCasillas() {
    while (this.titularesLocal.length < 5) {
      this.titularesLocal.push({
        id: 'l-' + this.titularesLocal.length,
        numero: '00',
        nombre: 'Sin asignar',
        puntos: 0,
        faltas: 0
      });
    }
    while (this.titularesVisita.length < 5) {
      this.titularesVisita.push({
        id: 'v-' + this.titularesVisita.length,
        numero: '00',
        nombre: 'Sin asignar',
        puntos: 0,
        faltas: 0
      });
    }
  },

  seleccionarJugador(jugador, bando) {
    this.menuOtrasFaltas = false;
    this.menuTirosLibres = false;
    if (this.jugadorSeleccionado?.id === jugador.id) {
      this.jugadorSeleccionado = null;
    } else {
      this.jugadorSeleccionado = { ...jugador, bando };
    }
  },

  sumarPuntosJugador(cantidad) {
    if (!this.jugadorSeleccionado) return;

    const { id, bando } = this.jugadorSeleccionado;

    if (bando === 'local') {
      this.puntosLocal += cantidad;
      const jug = this.titularesLocal.find((j) => j.id === id);
      if (jug) jug.puntos = (jug.puntos || 0) + cantidad;
    } else {
      this.puntosVisita += cantidad;
      const jug = this.titularesVisita.find((j) => j.id === id);
      if (jug) jug.puntos = (jug.puntos || 0) + cantidad;
    }

    
    this.jugadorSeleccionado = null;
    this.menuOtrasFaltas = false;
  },

  registrarTiroLibre(numeroTiro, acerto) {
    if (!this.jugadorSeleccionado) return;

    const { id, bando } = this.jugadorSeleccionado;

    if (acerto) {
      if (bando === 'local') {
        this.puntosLocal += 1;
        const jug = this.titularesLocal.find((j) => j.id === id);
        if (jug) jug.puntos = (jug.puntos || 0) + 1;
      } else {
        this.puntosVisita += 1;
        const jug = this.titularesVisita.find((j) => j.id === id);
        if (jug) jug.puntos = (jug.puntos || 0) + 1;
      }
    }

    console.log(
      `Tiro libre #${numeroTiro} (${bando}):`,
      acerto ? 'Acertado (+1)' : 'Fallado'
    );
  },

  sumarFaltaJugador(tipo = 'Personal') {
    if (!this.jugadorSeleccionado) return;

    const { id, bando } = this.jugadorSeleccionado;

    if (bando === 'local') {
      this.faltasLocal += 1;
      const jug = this.titularesLocal.find((j) => j.id === id);
      if (jug) jug.faltas = (jug.faltas || 0) + 1;
    } else {
      this.faltasVisita += 1;
      const jug = this.titularesVisita.find((j) => j.id === id);
      if (jug) jug.faltas = (jug.faltas || 0) + 1;
    }

    this.jugadorSeleccionado = null;
    this.menuOtrasFaltas = false;
  },

  alternarReloj() {
    if (this.editando) return;

    if (this.reloj) {
      clearInterval(this.reloj);
      this.reloj = null;
      this.pausarPosesion();
    } else {
      this.iniciarPosesion();
      this.reloj = setInterval(() => {
        if (this.segundos > 0) {
          this.segundos--;
        } else if (this.minutos > 0) {
          this.minutos--;
          this.segundos = 59;
        } else {
          clearInterval(this.reloj);
          this.reloj = null;
          this.pausarPosesion();
          this.verificarFinPeriodo();
        }

      }, 1000);
    }
  },
 
  verificarFinPeriodo() {
    if (this.prorrogaEvaluada) return;

    
    if (this.periodo === 4) {
      this.prorrogaEvaluada = true;

      if (this.puntosLocal === this.puntosVisita) {
        this.periodo = 5;
        this.minutos = this.minutosIniciales || 5;
        this.segundos = 0;
        this.posesion = this.posesionLarga;
        this.avisoProrroga = 'Empate al final del 4° periodo: ¡Se van a prórroga (Periodo 5)!';
      } else {
        this.avisoProrroga = '';
      }
    }
  },

  cambiarPeriodo() {
    this.prorrogaEvaluada = false;
    this.avisoProrroga = '';
    this.periodo = this.periodo < 5 ? this.periodo + 1 : 1;
  },

  iniciarPosesion() {
    if (this.relojPosesion || this.posesion <= 0) return;

    this.relojPosesion = setInterval(() => {
      if (this.posesion > 0) {
        this.posesion--;
      } else {
        this.pausarPosesion();
      }
    }, 1000);
  },

  pausarPosesion() {
    clearInterval(this.relojPosesion);
    this.relojPosesion = null;
  },

  alternarPosesion() {
    if (this.editando) return;
    if (this.relojPosesion) {
      this.pausarPosesion();
    } else {
      this.iniciarPosesion();
    }
  },

  reiniciarPosesion(segundos) {
    this.posesion = segundos;
    if (this.reloj && !this.relojPosesion) {
      this.iniciarPosesion();
    }
  },
  

  abrirEdicionReloj() {
    clearInterval(this.reloj);
    this.reloj = null;
    this.pausarPosesion();
    this.configurandoColores = false;
    this.editando = true;
  },

    abrirConfigColores() {
    this.editando = false;
    this.configurandoColores = !this.configurandoColores;
  },

  seleccionarColorEquipo(bando, hex) {
    if (bando === 'local') {
      this.colorLocal = hex;
    } else {
      this.colorVisita = hex;
    }
  },

  guardarTiempoReloj() {
    const mins = Math.max(0, Number(this.minutosIniciales) || 0);
    const segs = Math.min(59, Math.max(0, Number(this.segundosIniciales) || 0));

    if( mins === 0 && segs === 0){
      this.minutos = 1;
      this.minutosIniciales = 1;
      this.segundos = 0;
      this.segundosIniciales = 0;
    }else {
      this.minutos = mins;
      this.minutosIniciales = mins;
      this.segundos = segs;
      this.segundosIniciales = segs;
    }

    this.posesionCorta = Math.max(1, this.posesionCorta || 14);
    this.posesionLarga = Math.max(1, this.posesionLarga || 24);
    this.posesion = this.posesionLarga;
    this.editando = false;
  },

  reiniciarReloj() {
    clearInterval(this.reloj);
    this.reloj = null;
    this.pausarPosesion();
    this.minutos = Number(this.minutosIniciales || 0);
    this.segundos = Number(this.segundosIniciales || 0);
    this.posesion = this.posesionLarga;
  },

  terminarPartido() {
    if (!confirm('¿Seguro que deseas terminar el partido?'))return;
      clearInterval(this.reloj);
      this.pausarPosesion();
      this.reloj = null;

      const params = new URLSearchParams(window.location.search);
      const resultadoPartido = {
        id: params.get('id') || 'ultimo-partido',
        estado: 'terminado',
        fechaTermino: new Date().toISOString(),
        nombreLocal: this.nombreLocal,
        nombreVisita: this.nombreVisita,
        puntosLocal: this.puntosLocal,
        puntosVisita: this.puntosVisita,
        faltasLocal: this.faltasLocal,
        faltasVisita: this.faltasVisita,
        periodo: this.periodo,
        titularesLocal: this.titularesLocal,
        titularesVisita: this.titularesVisita,
      };
      localStorage.setItem('ultimo_partido_terminado', JSON.stringify(resultadoPartido));

      const historial = JSON.parse(localStorage.getItem('partidos_terminados') || '[]');
      historial.unshift(resultadoPartido);
      localStorage.setItem('partidos_terminados', JSON.stringify(historial));

      window.location.href = './Principal.html';
      
    }
  });
 if (window.Alpine) {
      window.Alpine.data('tableroPartido', componenteTablero);
    } else {
      document.addEventListener('alpine:init', () => {
        window.Alpine.data('tableroPartido', componenteTablero);
    });
  }
