const { ObjectId } = require("mongodb");
const repo = require("../repositorios/datos.repositorio");
const repoSensores = require("../repositorios/sensores.repositorio");
const { resolverDuenio } = require("./usuarios.servicio");
const { validarId, validarFecha } = require("../utiles");
/*===========================================================================*/
async function listaDatos(filtro, sensorNombre) {
    if (!sensorNombre) throw { status: 400, error: "falta nombre del sensor" };
    return repo.listaDatos({ ...filtro, sensorNombre });
}

/*------------------------------------------------------------------- */
async function agregarDato(usuario, datos) {
    const { sensorNombre, valor, fecha, userId } = datos;
    if (!sensorNombre || typeof valor !== "number") throw { status: 400, error: "sensorNombre y valor (número) son obligatorios" };
    validarFecha(fecha);

    const duenio = await resolverDuenio(usuario, userId);
    if (!(await repoSensores.buscarSensor({ nombre: sensorNombre, userId: duenio }))) throw { status: 404, error: "no se encontró un sensor llamado así" };

    const resultado = await repo.agregarDato({
        sensorNombre,
        valor,
        fecha: fecha ? new Date(fecha) : new Date(),
        userId: duenio,
    });
    return { _id: resultado.insertedId };
}

/*------------------------------------------------------------------- */
async function borrarDato(id, filtro) {
    validarId(id);
    const resultado = await repo.borrarDato({ _id: new ObjectId(id), ...filtro });
    if (resultado.deletedCount === 0) throw { status: 404, error: "dato no está" };
}

/*------------------------------------------------------------------- */
async function editarDato(id, filtro, datos) {
    validarId(id);
    const { valor, fecha } = datos;
    validarFecha(fecha);

    const cambios = {};
    if (valor !== undefined) {
        if (typeof valor !== "number") throw { status: 400, error: "valor debe ser número" };
        cambios.valor = valor;
    }
    if (fecha !== undefined) cambios.fecha = new Date(fecha);
    if (Object.keys(cambios).length === 0) throw { status: 400, error: "no hay nada para cambiar" };

    const resultado = await repo.editarDato({ _id: new ObjectId(id), ...filtro }, cambios);
    if (resultado.matchedCount === 0) throw { status: 404, error: "dato no está" };
}

/*===========================================================================*/
module.exports = { listaDatos, agregarDato, borrarDato, editarDato };