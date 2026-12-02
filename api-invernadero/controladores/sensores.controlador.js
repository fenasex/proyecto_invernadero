const servicio = require("../servicios/sensores.servicio");
const { filtroAdmin } = require("../utiles");
/*===========================================================================*/
async function listaSensores(req, res) {
    res.json(await servicio.listaSensores(filtroAdmin(req)));
}

/*------------------------------------------------------------------- */
async function agregarSensor(req, res) {
    res.status(201).json(await servicio.agregarSensor(req.usuario, req.body));
}

/*------------------------------------------------------------------- */
async function borrarSensor(req, res) {
    await servicio.borrarSensor(req.params.id, filtroAdmin(req));
    res.json({ ok: true });
}

/*------------------------------------------------------------------- */
async function editarSensor(req, res) {
    await servicio.editarSensor(req.params.id, filtroAdmin(req), req.body);
    res.json({ ok: true });
}
/*===========================================================================*/
module.exports = { listaSensores, agregarSensor, borrarSensor, editarSensor };












