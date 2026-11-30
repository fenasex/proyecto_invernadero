const { client } = require("./db"); /*holas credenciales *//*holas credenciales *//*holas credenciales */
const express = require("express");
const { validarUserId } = require("./middlewares");
const rutas = require("./rutas");
/*===========================================================================*/
const app = express();
app.use(require("cors")());
app.use(express.json());
app.use(express.static(require("path").join(__dirname, "..", "laweb")));   /*las vistas  */
app.use(validarUserId); 
app.use(rutas);

app.get("/", (req, res) => {
    res.send("tdo bien");
});

/*------------------------------------------------------------------- errores  */
app.use((err, req, res, next) => {
    if (err.status) return res.status(err.status).json({ error: err.error });
    console.log(err);
    res.status(500).json({ error: "error interno" });
});

/*===========================================================================*/
client.connect().then(() => {
    console.log("conectado a los datos VAAAAMOOOOOOOOs");
    app.listen(3000);
}).catch((err) => console.log("todo mal:", err.message));