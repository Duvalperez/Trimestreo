export default class Cl_vistaUtilidades {
    constructor() {
        this.controlador = null;
        this.sectionVistaUtilidades = document.getElementById('section-utilidad');
        this.movSalida = document.getElementById("movSalida");
        this.movTarjetUsuario = document.getElementById("");
        this.movEstructuraCargos = document.getElementById("btnEstructura");
        this.movMiembrosRegistrados = document.getElementById("btnMiembrosRegist");
        this.movPlanificacionTrimestral = document.getElementById("btnPlanificacion");
        this.movSalida.onclick = () => {
            this.controlador?.visualizadorVista(this.controlador.vistaUtilidades.sectionVistaUtilidades, this.controlador.vista.VistaRegistrosStyle);
        };
        this.movEstructuraCargos.onclick = () => this.movEstructura();
        this.movMiembrosRegistrados.onclick = () => this.movMiembrosRegis();
        this.movPlanificacionTrimestral.onclick = () => this.movPlanificacion();
    }
    movEstructura() {
        this.controlador?.visualizadorVista(this.controlador.vistaUtilidades.sectionVistaUtilidades, this.controlador.vistaOrganizacion.sectionOrganizacionVista);
    }
    movMiembrosRegis() {
        this.controlador?.visualizadorVista(this.controlador.vistaUtilidades.sectionVistaUtilidades, this.controlador.vistaMiembros._sectionRegistroMiembros);
    }
    movPlanificacion() {
        this.controlador?.visualizadorVista(this.controlador.vistaUtilidades.sectionVistaUtilidades, this.controlador.vistaListado.setcionVista);
    }
}
