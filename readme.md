# Bloom&Doom - Gestor de invernaderos 
Pagina web para gestionar los cultivos y sensores de un invernadero. Tiene un fronted (HTML + aLPINE.JS) que le pide todo a una api rest hecha con Express,
y los datos se guardan en MongoDB atlas.

**Integrantes:**
Agustin Vega , Renato villalobos, Fernanda Toloza.

**pagina desplegada en EC2:** http://bloomanddoom.duckdns.org/

------------------------------------------------------------
## Estructura del proyecto 

Api invernadero    -    backend(express + MongoDB)
controladores      -    reciben la peticion y responden 
servicios          -    reglas y validaciones 
repositorios       -    consultas a MongoDB
rutas.js           -    listas de rutas de la api 
middlewares.js     -    token (JWT) y permisos de admin
seed.js            -    carga los datos de prueba 
datos.json         -    datos de prueba 
laweb              -    fronted 
main.html          -    inicio de sesion y registro
vistasUser         -    vistas del usuario 
vistasAdmin        -    vistas del administrador 
js                 -    logica de cada vista (api.js hace las llamadas a la api)
css                -    

## Como levantarlo

se necesita node.js 20 o mas nuevo y acceso a la base de datos en MongoDB atlas.

1.- Instalar las dependencias:

cd api-invernadero
npm install 


2.- Crear el archivo "api-invernadero/atlas-credentials.env" con:

MONGODB_URI="mongodb+srv://USUARIO:CLAVE@CLUSTER.mongodb.net"
JWT_SECRET="un-texto-secreto-largo"

3.- En MongoDB atlas -> network access, agregar la ip del computador ( o EC2)

4.- solo si se quiere reiniciar 
node seed.js

5.- Prender la api
node index.js

6.- Abrir **http://localhost:3000/main.html** 

**Usuarios de prueba:** 
- Admin: 123
- contraseña: 123123
  
- Usuario: asd
- contraseña: asdasd
  
## Que se puede hacer 

---Usuario---
-Registrarse e iniciar sesion
-Ver un resumen en el inicio (cantidad de cultivos, sensores y datos, tarjetitas que al apretarlas se agrandan y muestran un gráfco con los datos, además de mínimo, primedio y máximo)
-Cultivos: agregar,ver,editar,eliminar - buscar por nombre,filtrar por tipo y ordenar por fecha 
-Sensores: ver,agregar,editar,eliminar sensores

---Administrador---
-Todo lo anterior 
-Al agregar un cultivo o sensor, elige a que usuario pertenece
-Crear y eliminar usuarios(incluidos otros admin)
-Ver metricas generales

## Rutas de la API

| Método | Ruta | Qué hace |
|---|---|---|
| POST | `/login` | inicia sesión y devuelve un token |
| POST | `/registro` | crea un usuario nuevo (siempre rol user) |
| GET / POST | `/cultivos` | lista (con `?tipo=` y `?orden=asc/desc`) / agrega |
| PATCH / DELETE | `/cultivos/:id` | edita / elimina |
| GET / POST | `/sensores` | lista / agrega |
| PATCH / DELETE | `/sensores/:id` | edita / elimina (borra también sus datos) |
| GET / POST | `/datos` | lista los datos de un sensor (`?sensor=nombre`) / agrega |
| PATCH / DELETE | `/datos/:id` | edita / elimina |
| GET | `/resumen` | resumen del usuario |
| GET | `/resumen/global` | resumen general (solo admin) |
| GET / POST | `/usuarios` | lista / crea usuarios (solo admin) |
| DELETE | `/usuarios/:id` | elimina un usuario (solo admin) |

Todas las rutas menos `/login` y `/registro` necesitan el token en el header `Authorization: Bearer <token>`.

## Supuestos

1. Hay dos roles: **user** y **admin**. El registro siempre crea usuarios normales; los admins solo los puede crear otro admin.
2. Cada usuario solo ve y modifica sus propios cultivos, sensores y datos. El admin ve y modifica los de todos.
3. Cuando el admin agrega un cultivo o sensor, elige el usuario dueño. Al editar no se puede cambiar el dueño.
4. Los tipos de cultivo son fijos: fruta, verdura, flor, hierba y otro.
5. Si no se indica fecha (de un cultivo o de un dato), se usa la fecha de hoy.
6. Un usuario no puede tener dos sensores con el mismo nombre. Los datos se asocian al sensor por su nombre: si el sensor se renombra, sus datos lo siguen, y si se elimina, se eliminan sus datos.
7. El valor de un dato siempre es un número. La unidad (°C, %, etc.) la define el sensor.
8. La sesión dura 12 horas; después hay que volver a iniciar sesión.
9. Las contraseñas se guardan con hash (scrypt con sal), nunca en texto plano.
10. cada usuaio solo tiene un invernadero
11. las tarjetas de la vista de inicio de usuario se muestran el gráfico con los datos
