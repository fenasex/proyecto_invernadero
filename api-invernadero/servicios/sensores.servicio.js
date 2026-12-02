const { ObjectId } = require("mongodb");
const repo = require("../repositorios/sensores.repositorio");
const repoDatos = require("../repositorios/datos.repositorio");
const { resolverDuenio } = require("./usuarios.servicio");
const { validarId } = require("../utiles");
/*===========================================================================*/


async function listaSensores(filtro) {
    return repo.listaSensores(filtro);
}


/*------------------------------------------------------------------- */
async function agregarSensor(usuario, datos) {
    const { nombre, descripcion, unidad, userId } = datos;
    if (!nombre || !descripcion || !unidad) throw { status: 400, error: "nombre, descripcion y unidad son obligatorios" };

    const duenio = await resolverDuenio(usuario, userId);
    if (await repo.buscarSensor({ nombre, userId: duenio })) throw { status: 409, error: "ya existe un sensor llamado así" };

    const resultado = await repo.agregarSensor({ nombre, descripcion, unidad, userId: duenio });
    return { _id: resultado.insertedId, nombre };
}


/*------------------------------------------------------------------- */
async function borrarSensor(id, filtro) {
    validarId(id);
    const borrado = await repo.borrarSensor({ _id: new ObjectId(id), ...filtro });
    if (!borrado) throw { status: 404, error: "sensor no está" };
    await repoDatos.borrarDatosDeSensor(borrado.nombre, borrado.userId);
}



/*------------------------------------------------------------------- */
async function editarSensor(id, filtro, datos) {
    validarId(id);
    const { nombre, descripcion, unidad } = datos;

    const cambios = {};
    if (nombre !== undefined) cambios.nombre = nombre;
    if (descripcion !== undefined) cambios.descripcion = descripcion;
    if (unidad !== undefined) cambios.unidad = unidad;
    if (Object.keys(cambios).length === 0) throw { status: 400, error: "no hay nada para cambiar" };

    const condicion = { _id: new ObjectId(id), ...filtro };
    const actual = await repo.buscarSensor(condicion);
    if (!actual) throw { status: 404, error: "sensor no está" };

    if (cambios.nombre && cambios.nombre !== actual.nombre) {
        if (await repo.buscarSensor({ nombre: cambios.nombre, userId: actual.userId })) throw { status: 409, error: "ya existe un sensor con ese nombre" };
        await repoDatos.renombrarSensorEnDatos(actual.nombre, cambios.nombre, actual.userId);
    }

    await repo.editarSensor(condicion, cambios);
}

/*===========================================================================*/
module.exports = { listaSensores, agregarSensor, borrarSensor, editarSensor };




                                                                                /* quedó leeendo */



