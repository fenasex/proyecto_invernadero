const servicio = require("../servicios/cultivos.servicio");
const { filtroAdmin } = require("../utiles");
/*===========================================================================*/
async function listaCultivos(req, res) {
    res.json(await servicio.listaCultivos(filtroAdmin(req), req.query.tipo, req.query.orden));
}

/*------------------------------------------------------------------- */

async function agregarCultivo(req, res) {
    res.status(201).json(await servicio.agregarCultivo(req.usuario, req.body));
}

/*------------------------------------------------------------------- */
async function borrarCultivo(req, res) {
    await servicio.borrarCultivo(req.params.id, filtroAdmin(req));
    res.json({ ok: true });
}

/*------------------------------------------------------------------- */
async function editarCultivo(req, res) {
    await servicio.editarCultivo(req.params.id, filtroAdmin(req), req.body);
    res.json({ ok: true });
}

/*===========================================================================*/
module.exports = { listaCultivos, agregarCultivo, borrarCultivo, editarCultivo };




