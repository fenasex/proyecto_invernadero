const crypto = require("crypto");
const { ObjectId } = require("mongodb");

/*===========================================================================*/
/*comparar   clave con el hash */
function verificarClave(clave, guardada) {
    const [salt, hash] = guardada.split(":");
    const hashIntento = crypto.scryptSync(clave, salt, 64);
    return crypto.timingSafeEqual(hashIntento, Buffer.from(hash, "hex"));
}
/*--------------------------------------------------------------------- hashea clave nueva con sal */
function hashClave(clave) {
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = crypto.scryptSync(clave, salt, 64).toString("hex");
    return `${salt}:${hash}`;
}
/*---------------------------------------------------------------------  filtro para admins (diferencia admin de uusario)*/
function filtroAdmin(req) {
    if (req.usuario.rol === "admin") {
        if (req.query.userId && ObjectId.isValid(req.query.userId)) {
            return { userId: new ObjectId(req.query.userId) };
        }
        return {};
    }
    
    return { userId: new ObjectId(req.usuario.id) };
}
/*--------------------------------------------------------------------- dejatodasapachurradasyjuntaslaspalabras*/
function normalizarTipo(tipo) {
    return String(tipo).trim().toLowerCase().replace(/\s+/g, " ");
}

/*--------------------------------------------------------------------- revisa q el id tenga formato de id */
function validarId(id) {
    if (!ObjectId.isValid(id)) throw { status: 400, error: "id malo" };
}
/*--------------------------------------------------------------------- si viene fecha, revisa q sea fecha */
function validarFecha(fecha) {
    if (fecha !== undefined && isNaN(new Date(fecha))) throw { status: 400, error: "fecha mala" };
}

/*

FORMATO FECHAS

"2026-11-20"					solo el dia.
"2026-11-20T08:00"				dia y hora.
"2026-11-20T11:00:00.000Z"		completa, en UTC, que es la que usa la web.

xd
*/



/*===========================================================================*/

module.exports = {verificarClave, filtroAdmin, normalizarTipo, validarFecha, validarId, hashClave };