const { ObjectId } = require("mongodb");
const repo = require("../repositorios/cultivos.repositorio");
const { resolverDuenio } = require("./usuarios.servicio");
const { normalizarTipo, validarId, validarFecha } = require("../utiles");
/*===========================================================================*/
async function listaCultivos(filtro, tipo, orden) {
    if (tipo) filtro.tipo = normalizarTipo(tipo);
    return repo.listaCultivos(filtro, orden === "asc" ? 1 : -1);
}

/*------------------------------------------------------------------- */
async function agregarCultivo(usuario, datos) {
    const { nombre, tipo, fecha, estacional, userId } = datos;
    if (!nombre || !tipo) throw { status: 400, error: "nombre y tipo obligatorios" };
    validarFecha(fecha);

    const duenio = await resolverDuenio(usuario, userId);
    const cultivo = {
        nombre,
        tipo: normalizarTipo(tipo),
        fecha: fecha ? new Date(fecha) : new Date(),
        estacional: Boolean(estacional),
        userId: duenio,
    };
    const resultado = await repo.agregarCultivo(cultivo);
    return { _id: resultado.insertedId, nombre, tipo: cultivo.tipo };
}

/*------------------------------------------------------------------- */
async function borrarCultivo(id, filtro) {
    validarId(id);
    const resultado = await repo.borrarCultivo({ _id: new ObjectId(id), ...filtro });
    if (resultado.deletedCount === 0) throw { status: 404, error: "cultivo no está" };
}

/*------------------------------------------------------------------- */
async function editarCultivo(id, filtro, datos) {
    validarId(id);
    const { nombre, tipo, fecha, estacional } = datos;
    validarFecha(fecha);

    const cambios = {};
    if (nombre !== undefined) cambios.nombre = nombre;
    if (tipo !== undefined) cambios.tipo = normalizarTipo(tipo);
    if (fecha !== undefined) cambios.fecha = new Date(fecha);
    if (estacional !== undefined) cambios.estacional = Boolean(estacional);
    if (Object.keys(cambios).length === 0) throw { status: 400, error: "no hay nada para cambiar" };

    const resultado = await repo.editarCultivo({ _id: new ObjectId(id), ...filtro }, cambios);
    if (resultado.matchedCount === 0) throw { status: 404, error: "cultivo no está" };
}

/*===========================================================================*/
module.exports = { listaCultivos, agregarCultivo, borrarCultivo, editarCultivo };







