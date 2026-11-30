const jwt = require("jsonwebtoken");
const { ObjectId } = require("mongodb");

/*===========================================================================*/
/*---------------------------------------------------------------------   filtro para admins SOLO ADIMNS*/
function soloAdmin(req, res, next) {
    if (req.usuario.rol !== "admin") {
        return res.status(403).json({ error: "solo admins" });
    }
    next();
}
/* esto es como cuando tienes 8 años y haces un club en una esquina y no dejas entrar a nadie que no tenga la contraseña pero después se la dices y se la pides */

/*---------------------------------------------------------------------  verificacion del token */
function verificarToken(req, res, next) {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token) {
        return res.status(401).json({ error: "falta token" });
    }

    try {
        req.usuario = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch {
        return res.status(401).json({ error: "token malo o vencido" });
    }
}

/*--------------------------------------------------------------------- paraver si el iduser está bueno*/
function validarUserId(req, res, next) {
    if (req.query.userId && !ObjectId.isValid(req.query.userId)) {
        return res.status(400).json({ error: "userId malo" });
    }
    next();
}



/*===========================================================================*/

module.exports = { verificarToken, soloAdmin, validarUserId };




