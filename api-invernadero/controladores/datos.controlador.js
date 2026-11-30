const servicio = require("../servicios/datos.servicio");
const { filtroAdmin } = require("../utiles");
/*===========================================================================*/
async function listaDatos(req, res) {
    res.json(await servicio.listaDatos(filtroAdmin(req), req.query.sensor));
}

/*------------------------------------------------------------------- */
async function agregarDato(req, res) {
    res.status(201).json(await servicio.agregarDato(req.usuario, req.body));
}

/*------------------------------------------------------------------- */
async function borrarDato(req, res) {
    await servicio.borrarDato(req.params.id, filtroAdmin(req));
    res.json({ ok: true });
}

/*------------------------------------------------------------------- */
async function editarDato(req, res) {
    await servicio.editarDato(req.params.id, filtroAdmin(req), req.body);
    res.json({ ok: true });
}

/*===========================================================================*/
module.exports = { listaDatos, agregarDato, borrarDato, editarDato };



