
const API = "";


const RAIZ = location.pathname.includes("/vistasUser/") || location.pathname.includes("/vistasAdmin/") ? "../" : "";
/*===========================================================================*/


async function api(ruta, metodo = "GET", body) {
    const r = await fetch(API + ruta, {
        method: metodo,
        headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + sessionStorage.getItem("token"),
        },

        body: body ? JSON.stringify(body) : undefined,
    });

    const datos = await r.json();

    // token malo vuelve al login (menos si el error es del propio login)
    if (r.status === 401 && ruta !== "/login") {
        sessionStorage.clear();
        location.href = RAIZ + "main.html";
    }

    // cualquier otro error lo lanza con el mensaje de la api
    if (!r.ok) throw new Error(datos.error);
    return datos;
}


/*===========================================================================*/
/* --------------------     sesión      --------------------*/
/* --------------------     sesión      --------------------*/
/* --------------------     sesión      --------------------*/

/* si no hay sesión, chao pescao, al login      lo otro es para cosas de amdins */
function exigirSesion(soloAdmin = false) {
    if (!sessionStorage.getItem("token")) {
        location.href = RAIZ + "main.html";
        return;
    }
    if (soloAdmin && sessionStorage.getItem("rol") !== "admin") {
        location.href = RAIZ + "vistasUser/inicio_usuario.html";    }
}

/*--------------------------------------------- */

function cerrarSesion() {
    sessionStorage.clear();
    location.href = RAIZ + "main.html";
}

/*-------------------------------------------------------------------*/
function usuarioActual() {
    return {
        nombre: sessionStorage.getItem("nombre"),
        rol: sessionStorage.getItem("rol"),
    };
}

