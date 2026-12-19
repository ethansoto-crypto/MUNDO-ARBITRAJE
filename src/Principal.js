import { obtenerPartidos } from './Api.js';
window.obtenerPartidos = obtenerPartidos;

const boton_cerrar_sesion = document.querySelector('#boton_cerrar_sesion');

if (boton_cerrar_sesion) {
  boton_cerrar_sesion.addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('sesion_activa');
    window.location.href = './index.html';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const partidosTerminados = JSON.parse(localStorage.getItem('partidos_terminados') || '[]');
  const tarjetasPartidos = document.querySelectorAll('section article');

  tarjetasPartidos.forEach((tarjeta) => {
    const enlace = tarjeta.querySelector('a');
    if (!enlace) return;

    const url = new URL(enlace.href, window.location.origin);
    const idLink = url.searchParams.get('id');
    const localLink = (url.searchParams.get('local') || '').toUpperCase();
    const visitaLink = (url.searchParams.get('visita') || '').toUpperCase();

    const terminado = partidosTerminados.find((partido) => {
      if (idLink && String(partido.id) === String(idLink)) return true;
      return (
        localLink &&
        visitaLink &&
        (partido.nombreLocal || '').toUpperCase() === localLink &&
        (partido.nombreVisita || '').toUpperCase() === visitaLink
      );
    });

    if (terminado && !enlace.parentElement.querySelector('.marcador-partido')) {
      enlace.style.display = 'none';

      const marcador = document.createElement('span');
      marcador.className = 'marcador-partido bg-emerald-950 text-amber-400 border border-emerald-500/40 font-bold text-xs md:text-sm px-3 py-1.5 rounded';
      marcador.textContent = `Terminado: ${terminado.puntosLocal} - ${terminado.puntosVisita}`;

      enlace.parentElement.appendChild(marcador);
    }
  });
});
