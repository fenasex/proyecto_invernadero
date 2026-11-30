const servicio = require("../servicios/resumen.servicio");
const { filtroAdmin } = require("../utiles");
/*===========================================================================*/
async function resumenUsuario(req, res) {
    res.json(await servicio.resumenUsuario(filtroAdmin(req)));
}

/*------------------------------------------------------------------- */
async function resumenGlobal(req, res) {
    res.json(await servicio.resumenGlobal());
}

/*===========================================================================*/
module.exports = { resumenUsuario, resumenGlobal };