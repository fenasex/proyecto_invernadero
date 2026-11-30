const fs = require("fs");
const { BSON } = require("mongodb");
const { client, db } = require("./db");
/*===========================================================================*/
/*chao pescao con todo y carga el datos.json qe está ahí */
async function main() {
    await client.connect();
    const datos = BSON.EJSON.parse(fs.readFileSync("datos.json", "utf8"));
    for (const nombre of Object.keys(datos)) {
        const coleccion = db().collection(nombre);
        await coleccion.deleteMany({});
        if (datos[nombre].length > 0) await coleccion.insertMany(datos[nombre]);
        console.log(nombre + ":", datos[nombre].length);
    }
    await client.close();
}

main();