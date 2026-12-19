### Nombre de proyecto: <Mundo Arbitraje>
### Integrantes: Giovanny Guerra, Javier Urrutia, Ethan Soto

Esta aplicación busca ayudar a aquellos planilleros y cronometristas a llevar todo lo que se necesita en el partido por ejemplo : tiempo, puntos, falta, etc.

Tecnologias usadas:

frontend:
- HTML
- CSS
- JavaScript
- Tailwind (Via CDN)
- Alpine.js (Vida CDN)

backend:

- Node.js 
- Express 
- Sequelize 
- SQLite3 
- JSON Web Token 
- bcryptjs 
- cors 



Requisitos:

- Node.js 22.12 o superior
- npm (viene con Node).
- Un navegador moderno.

### Como levantar el backend (Primera terminal)

Para levantar el backend se deben colocar los siguientes comandos en una terminal en el orden que se observan:

- cd backend -> Entra a backend.
- npm install -> Instala las dependencias necesarias.
- cp .env.example .env (En Windows: copy .env.example .env) -> Crea una copia del archivo de configuración para que el servidor funcione.
- npm run sembrar -> Carga los datos de prueba en la base de datos.
- npm run dev (API en http://localhost:3000/api) -> Inicia el servidor.

Se abrira una nube abajo a la derecha que tiene la opcion de llevar al servidor, posterior a eso se debe incluir al final del link /api/partidos (o jugadores).

### Como levantar el Frontend (Segunda terminal)

Para poder abrir la pagina web de manera local debe abrir el repositorio en codespaces, apretando el boton verde "code" y crear un nuevo codespace.

Una vez ya abierto colocar el siguiente comando en el terminal para instalar todos los archivos:

- npm install

Asi ya habra copiado todos los archivos localmente, para iniciar la pagina de manera local debe poner en la terminal:

- npm run dev

Con eso abajo a la derecha le aparecera la opcion de abrirlo en el navegador, si no en el apartado de puertos vera un url, al apretarla podra acceder a la pagina web 

### Como ejecutar el proyecto en GitHub Codespaces:

1) En la pestaña Puertos (Ports), cambia la visibilidad de los puertos 3000 y 5173 a Public.
2) fuera de backend, se crea un archivo .env con la URL publica de tu puerto 3000 terminada en /api: VITE_API_URL=https://codespace-se-puerto-3000.app.github.dev/api (Lo mismo se hace con .env de backend)

### Variables de entorno

PUERTO -> por defecto: 3000 -> Puerto donde se levanta el servidor Express.

JWT_SECRETO -> por defecto: cambia-este-secreto-por-uno-largo-y-al-azar -> Clave secreta para firmar y verificar los tokens JWT.

JWT_EXPIRA -> por defecto: 2h -> Tiempo de expiracion de la sesión JWT.

ORIGEN_FRONTEND -> por defecto: http://localhost:5173 -> URL permitida por CORS para que el frontend pueda consultar la API.

DB_ARCHIVO -> por defecto: datos/app.sqlite -> Ruta del archivo de base de datos SQLite.

### Credenciales:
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

### Tabla de Endpoint

| Método  | Ruta                                  | ¿Exige sesión o rol? | Códigos posibles |
| :---    | :---                                  | :---                 | :--- |
| POST    | /api/auth/registro                    | No                   | 201, 409, 422 |
| POST    | /api/auth/login                       | No                   | 200, 401, 422 |
| POST    | /api/auth/logout                      | No                   | 204 |
| GET     | /api/auth/yo                          | Si                   | 200, 401 |
| GET     | /api/partidos                         | Opcional             | 200 |
| GET     | /api/partidos/:id                     | Opcional             | 200, 404 |
| POST    | /api/partidos                         | Si                   | 201, 400, 401 |
| PUT     | /api/partidos/:id                     | Si                   | 200, 401, 403, 404 |
| DELETE  | /api/partidos/:id                     | Si                   | 204, 401, 403, 404 |
| GET     | /api/partidos/:id/jugadores           | No                   | 200, 404 |
| POST    | /api/partidos/:id/jugadores           | Si                   | 201, 401, 403, 404, 409 |
| DELETE  | /api/partidos/:id/jugadores/:jugadorId| Si                   | 204, 401, 403, 404 |
| GET     | /api/partidos/:id/incidencias         | No                   | 200, 404 |
| POST    | /api/partidos/:id/incidencias         | Si                   | 201, 401, 404, 422 |
| GET     | /api/incidencias/:id                  | No                   | 200, 404 |
| PUT     | /api/incidencias/:id                  | Si                   | 200, 401, 403, 404, 422 |
| DELETE  | /api/incidencias/:id                  | Si                   | 204, 401, 403, 404 |
| GET     | /api/jugadores                        | No                   | 200 |

### Modelo de datos

Modelos definidos con Sequelize en backend/src/modelos/:

Usuario(usuarios): nombre, usuario (único), passwordHash, rol (mc, arbitro, cronometrista).

Partido(partidos): equipoLocal, equipoVisitante, sede (UDP, USACH), categoria (Masculino, Femenino), fecha, hora, arbitro, mc, cronometrista, autorId.

Jugador(jugadores): equipo (local, visita), numero, nombre, titular, habilitado.

Incidencia(incidencias): partidoId, autorId, tipo, minuto, descripcion.

- Relaciones

    - Usuario 1:N Partido — un usuario puede crear muchos partidos (autorId, con onDelete: CASCADE).

    - Usuario 1:N Incidencia — un usuario puede registrar muchas incidencias (autorId).

    - Partido 1:N Incidencia — un partido puede tener muchas incidencias (partidoId).

    - Partido N:M Jugador — un partido tiene muchos jugadores y un jugador puede estar en muchos partidos (tabla intermedia partidoJugadores).

Funcion en js/api.js:                   Metodo:         Ruta:     

- obtenerPlanilla(forzarError)          Get             /api/planilla
- guardarPlanilla(datosPlanilla)        Post/Put        /api/planilla
- registrarUsuario(nuevoUsuario)        Post            /api/usuarios
- iniciarSesion(usuario, clave)         Post            /api/auth/login


