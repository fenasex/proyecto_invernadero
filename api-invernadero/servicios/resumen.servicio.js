const repoUsuarios = require("../repositorios/usuarios.repositorio");
const repoCultivos = require("../repositorios/cultivos.repositorio");
const repoSensores = require("../repositorios/sensores.repositorio");
const repoDatos = require("../repositorios/datos.repositorio");
/*===========================================================================*/
/*------------------------------------------------------------------- promedio min y maxde una lista de valores */
function metricas(valores) {
    if (valores.length === 0) return { promedio: null, minimo: null, maximo: null };
    let suma = 0;
    let minimo = valores[0];
    let maximo = valores[0];
    for (const v of valores) {
        suma += v;
        if (v < minimo) minimo = v;
        if (v > maximo) maximo = v;
    }
    return { promedio: Math.round((suma / valores.length) * 10) / 10, minimo, maximo };
}

/*------------------------------------------------------------------- resumen de un usuario */
async function resumenUsuario(filtro) {
    const cultivos = await repoCultivos.listaCultivos(filtro, -1);
    const sensores = await repoSensores.listaSensores(filtro);

    const cultivosPorTipo = {};
    for (const c of cultivos) {
        cultivosPorTipo[c.tipo] = (cultivosPorTipo[c.tipo] || 0) + 1;
    }

    let totalDatos = 0;
    const metricasSensores = [];
    for (const s of sensores) {
        const datos = await repoDatos.listaDatos({ userId: s.userId, sensorNombre: s.nombre });
        totalDatos += datos.length;
        const valores = datos.map((d) => d.valor);
        const m = metricas(valores);
        metricasSensores.push({
            nombre: s.nombre,
            unidad: s.unidad,
            cantidad: datos.length,
            ultimo: datos.length ? datos[datos.length - 1] : null,
            promedio: m.promedio,
            minimo: m.minimo,
            maximo: m.maximo,
        });
    }

    return {
        cultivos: cultivos.length,
        sensores: sensores.length,
        datos: totalDatos,
        cultivosPorTipo,
        metricasSensores,
    };
}

/*------------------------------------------------------------------- resumen de todos parael admin */
async function resumenGlobal() {
    const usuarios = await repoUsuarios.contarUsuarios();
    return {
        usuarios,
        invernaderos: usuarios,
        cultivos: await repoCultivos.contarCultivos({}),
        sensores: await repoSensores.contarSensores({}),
        datos: await repoDatos.contarDatos({}),
    };
}

/*===========================================================================*/
module.exports = { resumenUsuario, resumenGlobal };