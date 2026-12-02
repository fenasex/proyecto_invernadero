/*===========================================================================*/
/* lo de acá se lo pide a la api    */
/* lo de acá se lo pide a la api    */
/* lo de acá se lo pide a la api    */


/* <body x-data="gestorCultivos()">  asi se llama */

function gestorCultivos() {
    return {
        cultivos: [],       // lo que llega dela api
        tipo: "",           // filtro por tipo (lo filtra la api)
        orden: "desc",      // desc más nuevos primero, asc más viejos primero
        busqueda: "",       // buscador por nombre (filtra lo que ya llegó)
        mensaje: "",

        // SOLOADMIN
        esAdministrador: usuarioActual().rol === "admin",
        usuarios: [],       //cada usuario con sus cultivos adentro
        abiertos: [],       //  id de los usuarios desplegados

        //formulario para agregar o editar
        formulario: { nombre: "", tipo: "", fecha: "", estacional: false },
        editandoId: null,   // null = agregando, con id = editando ese cultivo 
        mostrarFormulario: false,

        tiposDisponibles: ["fruta", "verdura", "flor", "hierba", "otro"],

        /*-----------------------------------------------------------------  */
        async init() {
            await this.cargarCultivos();
            if (this.esAdministrador) await this.cargarUsuarios();
        },

        /*------------------------------------------------------------------- */
        /*      pide lista      */
        async cargarCultivos() {
            try {
                this.cultivos = await api("/cultivos?tipo=" + this.tipo + "&orden=" + this.orden);
            } catch (e) {
                this.mensaje = e.message;
            }
        },

        /*------------------------------------------------------------------- */
        /*      buscador por nombre       */
        cultivosFiltrados() {
            const busqueda = this.busqueda.trim().toLowerCase();
            return this.cultivos.filter((c) => c.nombre.toLowerCase().includes(busqueda));
        },
        /*------------------------------------------------------------------- */
        /*      muestra solo el día       */
        mostrarFecha(fecha) {
            return new Date(fecha).toLocaleDateString("es-CL", { timeZone: "UTC" });
        },

        /*------------------------------------------------------------------- */
        /*     el botn guardar agrega o edita      
        linea 63 despues de guardar recarga su lista de usuarios y en la tabla de admin sale la lista */
        async guardarCultivo() {
            if (this.editandoId) await this.editarCultivo();
            else await this.agregarCultivo();
            if(this.esAdministrador) await this.cargarUsuarios();
        },

        /*------------------------------------------------------------------- */
        /*      aggrega      */
        async agregarCultivo() {
            try {
                await api("/cultivos", "POST", {
                    userId: this.formulario.userId,
                    nombre: this.formulario.nombre,
                    tipo: this.formulario.tipo,
                    fecha: this.formulario.fecha || undefined,
                    estacional: this.formulario.estacional,
                });
                this.mensaje = "se agregó " + this.formulario.nombre + ".";
                this.limpiarFormulario();
                await this.cargarCultivos();
            } catch (e) {
                this.mensaje = e.message;
            }
        },

        /*---------------------------------------------------------------  */
        /*      pasa un cultivo al formulario para editarlo      */
        empezarEdicion(cultivo) {
            this.editandoId = cultivo._id;
            this.formulario = {
                nombre: cultivo.nombre,
                tipo: cultivo.tipo,
                fecha: cultivo.fecha.slice(0, 10),   // 2026-11-20T00:00 -> 2026-11-20
                estacional: cultivo.estacional,
            };
        },

        /*-------------------------------------------------------------------  */
        /*     editaa      */
        async editarCultivo() {
            try {
                await api("/cultivos/" + this.editandoId, "PATCH", {
                    nombre: this.formulario.nombre,
                    tipo: this.formulario.tipo,
                    fecha: this.formulario.fecha || undefined,
                    estacional: this.formulario.estacional,
                });
                this.mensaje = "cambios guardados";
                this.limpiarFormulario();
                await this.cargarCultivos();
            } catch (e) {
                this.mensaje = e.message;
            }
        },

        /*-------------------------------------------------------------------  */
        /*      vacía el formulario y sale de modo edición      */
        limpiarFormulario() {
            this.formulario = { nombre: "", tipo: "", fecha: "", estacional: false };
            this.editandoId = null;
        },

        /*-------------------------------------------------------------------  */

        /*      borra      */
        async eliminarCultivo(cultivo) {
            if (!confirm("¿de veras de veras que quieres borrar " + cultivo.nombre + "?")) return;
            try {
                await api("/cultivos/" + cultivo._id, "DELETE");
                this.mensaje = "se eliminó " + cultivo.nombre;
                await this.cargarCultivos();
                if (this.esAdministrador) await this.cargarUsuarios();
            } catch (e) {
                this.mensaje = e.message;
            }
        },

        /*------------------    SOLOADMIN   ---------------------------------------- */
        /*------------------    SOLOADMIN   ---------------------------------------- */
        /*------------------    SOLOADMIN   ---------------------------------------- */


        /*      pide usuarios con sus cultivos      */
        async cargarUsuarios() {
            try {
                this.usuarios = await api("/usuarios");
            } catch (e) {
                this.mensaje = e.message;
            }
        },
        /*------------------------------------------------------------------- */
        /*       SOLOADMIN abre o cierra el desplegable de un usuario      */
        alternarUsuario(id) {
            if (this.abiertos.includes(id)) {
                this.abiertos = this.abiertos.filter((a) => a !== id);
            } else {
                this.abiertos.push(id);
            }
        },

        /*------------------------------------------------------------------- */
        /*      SOLOADMIN dice si un usuario está desplegado      */
        estaAbierto(id) {
            return this.abiertos.includes(id);
        },

        /*------------------------------------------------------------------- */
        /*      SOLOADMIN cultivos de un usuario, filtrados por el buscador      */
        cultivosDeUsuario(usuario) {
            const busqueda = this.busqueda.trim().toLowerCase();
            return usuario.cultivos.filter((c) => c.nombre.toLowerCase().includes(busqueda));
        },














    };
}
