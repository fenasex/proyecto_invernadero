const jwt = require("jsonwebtoken");
const repo = require("../repositorios/usuarios.repositorio");
const repoCultivos = require("../repositorios/cultivos.repositorio");
const repoSensores = require("../repositorios/sensores.repositorio");
const repoDatos = require("../repositorios/datos.repositorio");


const { ObjectId } = require("mongodb");
const { verificarClave,hashClave, validarId } = require("../utiles");

/*===========================================================================*/
/*--------------------------------------------------------------------- hoal */
async function login(nombre, clave) {
    if (!nombre || !clave) {
        throw { status: 400, error: "el nombre yla clave es obligación" };
    }
    const usuario = await repo.buscarPorNombre(nombre);
    if (!usuario || !verificarClave(clave, usuario.clave)) {
        throw { status: 401, error: "usuario o contraseña mal" };
    }
    await repo.registrarAcceso(usuario._id);
     const token = jwt.sign(
        { id: usuario._id, nombre: usuario.nombre, rol: usuario.rol },
        process.env.JWT_SECRET,
        { expiresIn: "12h" }
    );
    return { token, rol: usuario.rol, nombre: usuario.nombre };
}

/*--------------------------------------------------------------------- dueñ quien pide o el userId si eres admin */
async function resolverDuenio(usuario, userId) {
    if (usuario.rol === "admin" && userId) {
        if (!ObjectId.isValid(userId)) throw { status: 400, error: "userId malo" };
        const duenio = new ObjectId(userId);
        if (!(await repo.buscarPorId(duenio))) throw { status: 404, error: "ese usuario no existe" };
        return duenio;
    }
    return new ObjectId(usuario.id);
}
/*------------------------------------------------------------------- lista usuarios con sus cultivos y sensores */
async function listaUsuarios() {
    const usuarios = await repo.listaUsuarios();
    for (const u of usuarios) {
        u.cultivos = await repoCultivos.listaCultivos({ userId: u._id }, -1);
        u.sensores = await repoSensores.listaSensores({ userId: u._id });
    }
    return usuarios;
}

/*------------------------------------------------------------------- hola usuario  */
async function agregarUsuario(datos) {
    const { nombre, clave, rol = "user" } = datos;
    if (!nombre || !clave) throw { status: 400, error: "nombre y clave obligatorios" };
    if (rol !== "user" && rol !== "admin") throw { status: 400, error: "rol debe ser user o admin" };
    if (await repo.buscarPorNombre(nombre)) throw { status: 409, error: "ese nombre ya existe" };

    const resultado = await repo.agregarUsuario({ nombre, clave: hashClave(clave), rol });
    return { _id: resultado.insertedId, nombre, rol };
}

/*------------------------------------------------------------------- chao usuario y todo lo suyo >:) */
async function borrarUsuario(id, usuario) {
    validarId(id);
    if (id === usuario.id) throw { status: 400, error: "no puedes borrarte" };

    const userId = new ObjectId(id);
    if (!(await repo.buscarPorId(userId))) throw { status: 404, error: "usuario no está" };

    await repoDatos.borrarDatosDeUsuario(userId);
    await repoSensores.borrarSensoresDeUsuario(userId);
    await repoCultivos.borrarCultivosDeUsuario(userId);
    await repo.borrarUsuario(userId);
}

/*------------------------------------------------------------------- registro: siempre crea rol user (el admin crea otros admins) */
async function registrarUsuario(datos) {
    return agregarUsuario({ nombre: datos.nombre, clave: datos.clave, rol: "user" });
}



/*===========================================================================*/
module.exports = { login, resolverDuenio, listaUsuarios, agregarUsuario, borrarUsuario,registrarUsuario };








