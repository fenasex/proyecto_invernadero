
const { db } = require("../db");

function usuarios() {
    return db().collection("usuarios");
}

/*===========================================================================*/                 /*igualsonclaras */


async function buscarPorNombre(nombre) {
    return usuarios().findOne({ nombre });
}
/*------------------------------------------------------------------- */

async function buscarPorId(id) {
    return usuarios().findOne({ _id: id });
}

/*------------------------------------------------------------------- */
/*------------------------------------------------------------------- */
/*------------------------------------------------------------------- */
async function listaUsuarios() {
    return usuarios().find({}, { projection: { clave: 0 } }).toArray();
}

/*------------------------------------------------------------------- */
async function agregarUsuario(usuario) {
    return usuarios().insertOne(usuario);
}

/*------------------------------------------------------------------- */
async function borrarUsuario(id) {
    return usuarios().deleteOne({ _id: id });
}
/*------------------------------------------------------------------- */
async function contarUsuarios() {
    return usuarios().countDocuments({});
}
/*------------------------------------------------------------------- */
async function registrarAcceso(id) {
    return usuarios().updateOne({ _id: id }, { $set: { ultimoAcceso: new Date() } });
}
/*===========================================================================*/
module.exports = { buscarPorNombre, buscarPorId,listaUsuarios, agregarUsuario, borrarUsuario,contarUsuarios, registrarAcceso};






