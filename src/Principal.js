const boton_iniciar_partido = document.querySelector('#boton_iniciar_partido')
const boton_cerrar_sesion = document.querySelector('#boton_cerrar_sesion')


boton_iniciar_partido.addEventListener("click", (e)=>{
    e.preventDefault()
    window.location.href = './Iniciar_partido.html';
});

boton_cerrar_sesion.addEventListener("click", (e)=>{
    e.preventDefault()
    window.location.href = './index.html';
});