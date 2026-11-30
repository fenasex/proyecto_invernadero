const { db } = require("../db");

function cultivos() {
    return db().collection("cultivos");
}
/*===========================================================================*/
async function listaCultivos(filtro, orden) {
    return cultivos().find(filtro).sort({ fecha: orden }).toArray();
}

/*------------------------------------------------------------------- */
async function agregarCultivo(cultivo) {
    return cultivos().insertOne(cultivo);
}

/*------------------------------------------------------------------- */
async function borrarCultivo(filtro) {
    return cultivos().deleteOne(filtro);
}

/*------------------------------------------------------------------- */
async function editarCultivo(filtro, cambios) {
    return cultivos().updateOne(filtro, { $set: cambios });
}
/*------------------------------------------------------------------- */
async function borrarCultivosDeUsuario(userId) {
    return cultivos().deleteMany({ userId });
}
/*------------------------------------------------------------------- */
async function contarCultivos(filtro) {
    return cultivos().countDocuments(filtro);
}
/*===========================================================================*/
module.exports = { listaCultivos, agregarCultivo, borrarCultivo, editarCultivo, borrarCultivosDeUsuario,contarCultivos };






