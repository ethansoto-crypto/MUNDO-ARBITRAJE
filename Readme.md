### Nombre de proyecto: <Mundo Arbitraje>
### Integrantes: Giovanny Guerra, Javier Urrutia, Ethan Soto

Esta aplicación busca ayudar a aquellos planilleros y cronometristas a llevar todo lo que se necesita en el partido por ejemplo : tiempo, puntos, falta, etc.

Tecnologias usadas:
- HTML
- CSS
- JavaScript
- Tailwind (Via CDN)
- Alpine.js (Vida CDN)

Requisitos:
- Navegador web moderno


Para poder abrir la pagina web de manera local debe abrir el repositorio en codespaces, apretando el boton verde "code" y crear un nuevo codespace.

Una vez ya abierto colocar el siguiente comando en el terminal para instalar todos los archivos:

- npm install

Asi ya habra copiado todos los archivos localmente, para iniciar la pagina de manera local debe poner en la terminal:

- npm run dev

Con eso abajo a la derecha le aparecera la opcion de abrirlo en el navegador, si no en el apartado de puertos vera un url, al apretarla podra acceder a la pagina web 


Credenciales:
Para poder acceder a todas las paginas del sitio web es nesesario logearse antes, para ello debe elegir alguno de estos 3 usuarios:

Usuario 1:
Nombre de usuario: javier_urrutia23
Contraseña: 12345678

Usuario 2:
Nombre de usuario: giovanny_guerra4
Contraseña: G1234567

Usuario 3:
Nombre de usuario: ethan_soto8
Contraseña: Ethan1234


Funcion en js/api.js:                   Metodo:         Ruta:     

- obtenerPlanilla(forzarError)          Get             /api/planilla
- guardarPlanilla(datosPlanilla)        Post/Put        /api/planilla
- registrarUsuario(nuevoUsuario)        Post            /api/usuarios
- iniciarSesion(usuario, clave)         Post            /api/auth/login

### Como levantar el backend

Para levantar el backend se deben colocar los siguientes comandos en una terminal en el orden que se observan:

- cd backend -> Entra a backend.
- npm install -> Instala las dependencias necesarias.
- cp .env.example .env (En Windows: copy .env.example .env) -> Crea una copia del archivo de configuración para que el servidor funcione.
- npm run sembrar -> Carga los datos de prueba en la base de datos.
- npm run dev (API en http://localhost:3000/api) -> Inicia el servidor.

Se abrira una nube abajo a la derecha que tiene la opcion de llevar al servidor, posterior a eso se debe incluir al final del link /api/partidos (o jugadores).
