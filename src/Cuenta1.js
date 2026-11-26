const boton_registrar = document.querySelector('#registrar')
const usuario_1 = document.querySelector('#usuario_1')
const contraseña_1 = document.querySelector('#contraseña_1')
const contraseña_2 = document.querySelector('#contraseña_2')
const correo = document.querySelector('#correo')
const telefono = document.querySelector('#telefono')

const CLAVE_USUARIO = 'usuario_mundo_arbitraje'
const CLAVE_SESION = 'sesion_activa'

boton_registrar.addEventListener("click", (e)=>{
  e.preventDefault()

 const nombreUsuario = usuario_1.value.trim()
 const clave1 = contraseña_1.value
 const clave2 = contraseña_2.value
 const correoUsuario = correo.value.trim()
 const telefonoUsuario = telefono.value.trim()


  if( !nombreUsuario || !clave1 || !clave2 || !correoUsuario){
  alert("completa usuario,contraseña,confirma y correo")
  return
  }
  if(clave1 !== clave2){
    alert("contraseña diferentes")
    return
  }

  const usuariosGuardados = JSON.parse(localStorage.getItem(CLAVE_USUARIO) || '[]')

  const yaExite =usuariosGuardados.some((u) => 
  u.usuario.toLowerCase() === nombreUsuario.toLowerCase() ||
  u.correo.toLowerCase() === correoUsuario.toLowerCase()
)

if(yaExite){
  alert("El usuario ya existe")
  return
}

const nuevaCuenta = {
  usuario: nombreUsuario,
  password: clave1,
  correo: correoUsuario,
  telefono: telefonoUsuario
}

usuariosGuardados.push(nuevaCuenta)
  localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuariosGuardados))
  localStorage.setItem(CLAVE_SESION, JSON.stringify({
    usuario: nuevaCuenta.usuario,
    correo: nuevaCuenta.correo
  }))

  window.location.href = './Principal.html'
})