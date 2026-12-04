/*===========================================================================*/
/* lo de acá se lo pide a la api    */
/* lo de acá se lo pide a la api    */
/* lo de acá se lo pide a la api    */




/* <body x-data="gestorSensores()">  asi se llama */

function gestorSensores() {
    return {
        sensores: [],       // lo que llega de la api
        datos: {},          // lecturas de cada sensor (más nuevas primero), guardadas por su _id
        abiertos: [],       // ids de lo que está desplegado (sensores, y usuarios en el admin)
        usuarios: [],       // solo admin: para agrupar los sensores por usuario
        esAdministrador: usuarioActual().rol === 'admin',
        mostrarFormulario: false,
        formulario: { userId: '', nombre: '', descripcion: '', unidad: '' },
        editandoId: null,
        busqueda: '',
        mensaje: '',

        /*-----------------------------------------------------------------  */
        async init() {
            await this.cargarSensores();
        },

        /*-----------------------------------------------------------------  */
        /*      pide los sensores, los datos de cada uno, y (SOLOSIESADMIN) los usuarios      */
        async cargarSensores() {
            try {
                this.sensores = await api('/sensores');
                for (const s of this.sensores) {
                    await this.cargarDatos(s);
                }
                if (this.esAdministrador) this.usuarios = await api('/usuarios');
            } catch (e) {
                this.mensaje = e.message;
            }
        },

        /*-----------------------------------------------------------------  */
        /*      pide las lecturas de un sensor y las deja de la más nueva a la más vieja      */
        async cargarDatos(sensor) {
            const lista = await api('/datos?sensor=' + encodeURIComponent(sensor.nombre) + '&userId=' + sensor.userId);
            this.datos[sensor._id] = lista.reverse();
        },

        /*-----------------------------------------------------------------  */
        /*      buscador por nombre o descripción      */
        sensoresFiltrados(lista = this.sensores) {
            const busqueda = this.busqueda.trim().toLowerCase();
            return lista.filter((s) => (s.nombre + ' ' + s.descripcion).toLowerCase().includes(busqueda));
        },

        /*-----------------------------------------------------------------  */
        /*      abre o cierra un desplegable (sensor o usuario)      */
        alternar(id) {
            if (this.abiertos.includes(id)) {
                this.abiertos = this.abiertos.filter((a) => a !== id);
            } else {
                this.abiertos.push(id);
            }
        },

        /*-----------------------------------------------------------------  */
        estaAbierto(id) {
            return this.abiertos.includes(id);
        },

        /*-----------------------------------------------------------------  */
        /*   lecturas de un sensor nuevas primero     */
        datosDe(sensor) {
            return this.datos[sensor._id] || [];
        },

        /*-----------------------------------------------------------------  */
        /*      la lectura más reciente (o null si no tiene)      */
        ultimaLectura(sensor) {
            return this.datosDe(sensor)[0] || null;
        },

        /*-----------------------------------------------------------------  */
        mostrarFechaHora(fecha) {
            return new Date(fecha).toLocaleString('es-CL');
        },

        /*-----------------------------------------------------------------  */
        async eliminarSensor(sensor) {
            if (!confirm('¿Eliminar ' + sensor.nombre + ' y todos sus datos?')) return;
            try {
                await api('/sensores/' + sensor._id, 'DELETE');
                this.mensaje = 'Se eliminó ' + sensor.nombre;
                await this.cargarSensores();
            } catch (e) {
                this.mensaje = e.message;
            }
        },
        /*-----------------------------------------------------------------  */
        /*     el botón guardar agrega o edita      */
        async guardarSensor() {
            if (this.editandoId) await this.editarSensor();
            else await this.agregarSensor();
        },

        /*-----------------------------------------------------------------  */
        /*      agrega (si es admin, para el usuario elegido)      */
        async agregarSensor() {
            try {
                await api('/sensores', 'POST', {
                    userId: this.formulario.userId,
                    nombre: this.formulario.nombre,
                    descripcion: this.formulario.descripcion,
                    unidad: this.formulario.unidad,
                });
                this.mensaje = 'Se agregó ' + this.formulario.nombre;
                this.limpiarFormulario();
                await this.cargarSensores();
            } catch (e) {
                this.mensaje = e.message;
            }
        },

        /*-----------------------------------------------------------------  */
        /*      pasa un sensor al formulario para editarlo      */
        empezarEdicion(sensor) {
            this.editandoId = sensor._id;
            this.formulario = { nombre: sensor.nombre, descripcion: sensor.descripcion, unidad: sensor.unidad };
            this.mostrarFormulario = true;
        },

        /*-----------------------------------------------------------------  */
        /*      edita      */
        async editarSensor() {
            try {
                await api('/sensores/' + this.editandoId, 'PATCH', {
                    nombre: this.formulario.nombre,
                    descripcion: this.formulario.descripcion,
                    unidad: this.formulario.unidad,
                });
                this.mensaje = 'Cambios guardados';
                this.limpiarFormulario();
                await this.cargarSensores();
            } catch (e) {
                this.mensaje = e.message;
            }
        },

        /*-----------------------------------------------------------------  */
        /*      vacía el formulario, sale de edición y lo cierra      */
        limpiarFormulario() {
            this.formulario = { userId: '', nombre: '', descripcion: '', unidad: '' };
            this.editandoId = null;
            this.mostrarFormulario = false;
        },

        /*-----------------------------------------------------------------  */
        /*      SOLOADMIN sensores de un usuario (con el buscador)      */
        sensoresDeUsuario(usuario) {
            return this.sensoresFiltrados(this.sensores.filter((s) => s.userId === usuario._id));
        },
    };
}
