/*===========================================================================*/
/* lo de acá se lo pide a la api    */
/* lo de acá se lo pide a la api    */
/* lo de acá se lo pide a la api    */



function panelAdmin() {
    return {
        usuarioActivo: usuarioActual(),
        usuariosLista: [],
        accesos: [],                        // se arma con el ultimoAcceso de cada usuario
        resumen: { usuarios: 0, invernaderos: 0, cultivos: 0, sensores: 0, datos: 0 },
        nombreNuevo: '',
        claveNueva: '',
        rolNuevo: 'usuario',
        mensaje: '',

        async init() {
            await this.cargar();
        },

        /*------------------------------------------------------------------- */

        async cargar() {
            try {
                this.usuariosLista = await api('/usuarios');
                this.resumen = await api('/resumen/global');
                this.accesos = this.usuariosLista
                    .filter((u) => u.ultimoAcceso)
                    .sort((a, b) => new Date(b.ultimoAcceso) - new Date(a.ultimoAcceso))
                    .map((u) => ({ nombreUsuario: u.nombre, fecha: u.ultimoAcceso }));
            } catch (e) {
                this.mensaje = e.message;
            }
        },

        usuariosTotales() {
            return this.resumen.usuarios;
        },

        cultivosTotales() {
            return this.resumen.cultivos;
        },

        sensoresTotales() {
            return this.resumen.sensores;
        },

        rolUsuario(usuario) {
            return usuario.rol === 'admin' ? 'Administrador' : 'Usuario';
        },

        fechaAcceso(acceso) {
            const fecha = new Date(acceso.fecha);
            return Number.isNaN(fecha.getTime()) ? acceso.fecha : fecha.toLocaleString('es-CL');
        },

        async crearUsuario() {
            try {
                const nombre = this.nombreNuevo.trim();
                await api('/usuarios', 'POST', {
                    nombre,
                    clave: this.claveNueva,
                    rol: this.rolNuevo === 'administrador' ? 'admin' : 'user',
                });
                this.nombreNuevo = '';
                this.claveNueva = '';
                this.rolNuevo = 'usuario';
                this.mensaje = `Se creó la cuenta de ${nombre}.`;
                await this.cargar();
            } catch (e) {
                this.mensaje = e.message;
            }
        },

        async eliminarUsuario(usuario) {
            if (!window.confirm(`¿Eliminar la cuenta de ${usuario.nombre} y todo lo suyo?`)) return;
            try {
                await api('/usuarios/' + usuario._id, 'DELETE');
                this.mensaje = `Se eliminó la cuenta de ${usuario.nombre}.`;
                await this.cargar();
            } catch (e) {
                this.mensaje = e.message;
            }
        }
    };
}
