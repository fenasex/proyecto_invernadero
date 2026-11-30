const { db } = require("../db");

function datos() {
    return db().collection("datosSensor");
}
/*===========================================================================*/
async function listaDatos(filtro) {
    return datos().find(filtro).sort({ fecha: 1 }).toArray();
}

/*------------------------------------------------------------------- */
async function agregarDato(dato) {
    return datos().insertOne(dato);
}

/*------------------------------------------------------------------- */
async function borrarDato(filtro) {
    return datos().deleteOne(filtro);
}

/*------------------------------------------------------------------- */
async function editarDato(filtro, cambios) {
    return datos().updateOne(filtro, { $set: cambios });
}

/*------------------------------------------------------------------- */
async function borrarDatosDeSensor(sensorNombre, userId) {
    return datos().deleteMany({ sensorNombre, userId });
}

/*------------------------------------------------------------------- */
async function renombrarSensorEnDatos(nombreViejo, nombreNuevo, userId) {
    return datos().updateMany({ sensorNombre: nombreViejo, userId }, { $set: { sensorNombre: nombreNuevo } });
}
/*------------------------------------------------------------------- */
async function borrarDatosDeUsuario(userId) {
    return datos().deleteMany({ userId });
}
/*------------------------------------------------------------------- */
async function contarDatos(filtro) {
    return datos().countDocuments(filtro);
}
/*===========================================================================*/
module.exports = { listaDatos, agregarDato, borrarDato, editarDato, borrarDatosDeSensor, renombrarSensorEnDatos,borrarDatosDeUsuario,contarDatos };