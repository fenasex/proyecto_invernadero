const express = require("express");
const usuarios = require("./controladores/usuarios.controlador");
const cultivos = require("./controladores/cultivos.controlador");
const { verificarToken, soloAdmin } = require("./middlewares");
const sensores = require("./controladores/sensores.controlador");
const datos = require("./controladores/datos.controlador");
const resumen = require("./controladores/resumen.controlador");




const router = express.Router();
/*===========================================================================*/
router.post("/login", usuarios.login);
router.post("/registro", usuarios.registrarUsuario);
/*------------------------------------------------------------------- */
router.get("/cultivos", verificarToken, cultivos.listaCultivos);
router.post("/cultivos", verificarToken, cultivos.agregarCultivo);
router.delete("/cultivos/:id", verificarToken, cultivos.borrarCultivo);
router.patch("/cultivos/:id", verificarToken, cultivos.editarCultivo);

/*------------------------------------------------------------------- */
router.get("/sensores", verificarToken, sensores.listaSensores);
router.post("/sensores", verificarToken, sensores.agregarSensor);
router.delete("/sensores/:id", verificarToken, sensores.borrarSensor);
router.patch("/sensores/:id", verificarToken, sensores.editarSensor);

/*------------------------------------------------------------------- */
router.get("/datos", verificarToken, datos.listaDatos);
router.post("/datos", verificarToken, datos.agregarDato);
router.delete("/datos/:id", verificarToken, datos.borrarDato);
router.patch("/datos/:id", verificarToken, datos.editarDato);

/*------------------------------------------------------------------- */
/*------------------------------------------------------------------- solo deadmin */
router.get("/usuarios", verificarToken, soloAdmin, usuarios.listaUsuarios);
router.post("/usuarios", verificarToken, soloAdmin, usuarios.agregarUsuario);
router.delete("/usuarios/:id", verificarToken, soloAdmin, usuarios.borrarUsuario);
/*------------------------------------------------------------------- resumenes de inicio*/
router.get("/resumen", verificarToken, resumen.resumenUsuario);
router.get("/resumen/global", verificarToken, soloAdmin, resumen.resumenGlobal);
/*===========================================================================*/
module.exports = router;








