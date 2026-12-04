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
        mostrarMenu: false,
        busqueda: '',
        mensaje: '',
        formulario: {nombre ‘ ’,descripcion: ‘ ’,unidad: ‘ ’,userId: ‘ ’,
                     editantoId: null,
                     mostrarFormulario: false,
                     nuevoValor: {},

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
        async guardarSensor() {
            try {
                if (this.editandoId) {
                    await api('/sensores/' + this.editandoId, 'PATCH', {
                        nombre: this.formulario.nombre,
                        descripcion: this.formulario.descripcion,
                        unidad: this.formulario.unidad,
                    });
                    this.mensaje = 'cambios guardados';
                } else {
                    await api('/sensores', 'POST', this.formulario);
                    this.mensaje = 'se agregó ' + this.formulario.nombre;
                }
                this.limpiarFormulario();
                this.mostrarFormulario = false;
                await this.cargarSensores();
            } catch (e) {
                this.mensaje = e.message;
            }
        },

        /*-----------------------------------------------------------------  */
        /*     se edita eñ sensor      */
        empezarEdicion(sensor) {
            this.editandoId = sensor._id;
            this.formulario = { nombre: sensor.nombre, descripcion: sensor.descripcion, unidad: sensor.unidad, userId: '' };
            this.mostrarFormulario = true;
        },

        /*-----------------------------------------------------------------  */
        /*      vacía el formulario y sale de modo edición      */
        limpiarFormulario() {
            this.formulario = { nombre: '', descripcion: '', unidad: '', userId: '' };
            this.editandoId = null;
        },

        /*-----------------------------------------------------------------  */
        /*      agrega una nueva lectura en el sensor      */
        async agregarDato(sensor) {
            try {
                await api('/datos', 'POST', {
                    sensorNombre: sensor.nombre,
                    valor: Number(this.nuevoValor[sensor._id]),
                    userId: sensor.userId,
                });
                this.nuevoValor[sensor._id] = '';
                this.mensaje = 'dato agregado a ' + sensor.nombre;
                await this.cargarDatos(sensor);
            } catch (e) {
                this.mensaje = e.message;
            }
        },            

        /*-----------------------------------------------------------------  */
        /*      SOLOADMIN sensores de un usuario (con el buscador)      */
        sensoresDeUsuario(usuario) {
            return this.sensoresFiltrados(this.sensores.filter((s) => s.userId === usuario._id));
        },
    };
}
