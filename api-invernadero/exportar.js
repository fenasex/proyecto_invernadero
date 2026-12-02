const fs = require("fs");
const { BSON } = require("mongodb");
const { client, db } = require("./db");
/*===========================================================================*/
/* copia todo lo que hay en la base a losdatos.json */
async function main() {
    await client.connect();
    const datos = {};
    for (const nombre of ["usuarios", "cultivos", "sensores", "datosSensor"]) {
        datos[nombre] = await db().collection(nombre).find().toArray();
    }
    fs.writeFileSync("losdatos.json", BSON.EJSON.stringify(datos, null, 2, { relaxed: false }));
    console.log("exportado:", Object.keys(datos).map((k) => k + " " + datos[k].length).join(", "));
    await client.close();
}

main();