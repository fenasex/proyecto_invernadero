const { db } = require("../db");

function sensores() {
    return db().collection("sensores");
}
/*===========================================================================*/
async function listaSensores(filtro) {
    return sensores().find(filtro).toArray();
}


/*------------------------------------------------------------------- */
async function buscarSensor(filtro) {
    return sensores().findOne(filtro);
}

/*------------------------------------------------------------------- */
async function agregarSensor(sensor) {
    return sensores().insertOne(sensor);
}

/*------------------------------------------------------------------- */
async function borrarSensor(filtro) {
    return sensores().findOneAndDelete(filtro);
}

/*------------------------------------------------------------------- */
async function editarSensor(filtro, cambios) {
    return sensores().updateOne(filtro, { $set: cambios });
}
/*------------------------------------------------------------------- */
async function borrarSensoresDeUsuario(userId) {
    return sensores().deleteMany({ userId });
}/*------------------------------------------------------------------- */
async function contarSensores(filtro) {
    return sensores().countDocuments(filtro);
}
/*===========================================================================*/
module.exports = { listaSensores, buscarSensor, agregarSensor, borrarSensor, editarSensor,borrarSensoresDeUsuario,contarSensores };









