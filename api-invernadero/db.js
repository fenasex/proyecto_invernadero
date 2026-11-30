require("dotenv").config({ path: "atlas-credentials.env" });/*holas credenciales */
const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGODB_URI);

function db() {
    return client.db("invernadero");
}

module.exports = { client, db };











