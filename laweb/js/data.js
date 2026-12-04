/*===========================================================================*/
/* lo de acá se lo pide a la api    */
/* lo de acá se lo pide a la api    */
/* lo de acá se lo pide a la api    */

/* <body x-data="gestorInicio()">  */

let grafico = null;   /*xd*/

function gestorInicio() {
    return {
        resumen: { cultivos: 0, sensores: 0, datos: 0, cultivosPorTipo: {}, metricasSensores: [] },        mensaje: '',
        abierto: null,      // nombre del sensor con la tarjeta abierta (null = ninguna)
        lecturas: [],       // lecturas del sensor abierto (más viejas primero, como va el gráfico)

        /*-----------------------------------------------------------------  */
        async init() {
            try {
                this.resumen = await api('/resumen');
            } catch (e) {
                this.mensaje = e.message;
            }
        },

        /*-----------------------------------------------------------------  */
        /*      abre o cierra la tarheta, solo una a la vez      */
        async abrir(s) {
            if (grafico) {
                grafico.destroy();
                grafico = null;
            }
            if (this.abierto === s.nombre) {
                this.abierto = null;
                return;
            }
            try {
                this.lecturas = await api('/datos?sensor=' + encodeURIComponent(s.nombre));
                this.abierto = s.nombre;
                await this.$nextTick();
                this.dibujar(s);
            } catch (e) {
                this.mensaje = e.message;
            }
        },

        /*-----------------------------------------------------------------  */
        estaAbierto(s) {
            return this.abierto === s.nombre;
        },

        /*-----------------------------------------------------------------  */
        /*    mas nuevas arriba      */
        lecturasNuevasPrimero() {
            return [...this.lecturas].reverse();
        },

        /*-----------------------------------------------------------------  */
        mostrarFechaHora(fecha) {
            return new Date(fecha).toLocaleString('es-CL');
        },

        /*-----------------------------------------------------------------  */
        /*      dibuja el grafico en la tarjeta   */
        dibujar(s) {
            if (this.lecturas.length === 0) return;
            grafico = new Chart(document.getElementById('grafico'), {
                type: 'line',
                data: {
                    labels: this.lecturas.map((d) => this.mostrarFechaHora(d.fecha)),
                    datasets: [{
                        label: s.nombre + ' (' + s.unidad + ')',
                        data: this.lecturas.map((d) => d.valor),
                        borderColor: '#346943',
                        backgroundColor: '#346943',
                        tension: 0.2,
                    }],
                },
                options: { maintainAspectRatio: false },
            });
        },
    };
}