const boton_cerrar_sesion = document.querySelector('#boton_cerrar_sesion')


boton_cerrar_sesion.addEventListener("click", (e)=>{
    e.preventDefault()
    window.location.href = './index.html';
});