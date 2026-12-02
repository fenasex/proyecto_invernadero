const servicio = require("../servicios/usuarios.servicio");
/*===========================================================================*/
async function login(req, res) {
    res.json(await servicio.login(req.body.nombre, req.body.clave));
}
/*------------------------------------------------------------------- */
async function listaUsuarios(req, res) {
    res.json(await servicio.listaUsuarios());
}

/*------------------------------------------------------------------- */
async function agregarUsuario(req, res) {
    res.status(201).json(await servicio.agregarUsuario(req.body));
}

/*------------------------------------------------------------------- */
async function borrarUsuario(req, res) {
    await servicio.borrarUsuario(req.params.id, req.usuario);
    res.json({ ok: true });
}

/*------------------------------------------------------------------- */
async function registrarUsuario(req, res) {
    res.status(201).json(await servicio.registrarUsuario(req.body));
}




/*===========================================================================*/ /*innecesario q quede tan bonito, pero pues, */
module.exports = { login, listaUsuarios,agregarUsuario, borrarUsuario, registrarUsuario };










