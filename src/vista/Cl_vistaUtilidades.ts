import Cl_controlador from "../Cl_controlador.js";

export default class Cl_vistaUtilidades{
    public controlador: Cl_controlador | null = null;
    public sectionVistaUtilidades:HTMLDivElement = document.getElementById('section-utilidad')  as HTMLDivElement;
    private movSalida :HTMLElement;
    private movTarjetUsuario:HTMLElement;
    private movEstructuraCargos:HTMLElement;
    private movMiembrosRegistrados:HTMLElement;
    private movPlanificacionTrimestral:HTMLElement;
    constructor(){
        this.movSalida = document.getElementById("movSalida") as HTMLElement;
        this.movTarjetUsuario = document.getElementById("") as HTMLElement;
        this.movEstructuraCargos = document.getElementById("btnEstructura") as HTMLElement;
        this.movMiembrosRegistrados = document.getElementById("btnMiembrosRegist") as HTMLElement;
        this.movPlanificacionTrimestral = document.getElementById("btnPlanificacion") as HTMLElement;
        this.movSalida.onclick = ()=>{
            this.controlador?.visualizadorVista(this.controlador.vistaUtilidades.sectionVistaUtilidades, this.controlador.vista.VistaRegistrosStyle)
        }
        this.movEstructuraCargos.onclick = () => this.movEstructura();
        this.movMiembrosRegistrados.onclick =()=> this.movMiembrosRegis();
        this.movPlanificacionTrimestral.onclick =()=> this.movPlanificacion();
        
    }
    movEstructura(){
        this.controlador?.visualizadorVista(this.controlador.vistaUtilidades.sectionVistaUtilidades, this.controlador.vistaOrganizacion.sectionOrganizacionVista)
    }
    movMiembrosRegis(){
        this.controlador?.visualizadorVista(this.controlador.vistaUtilidades.sectionVistaUtilidades,this.controlador.vistaMiembros._sectionRegistroMiembros)
    }
    movPlanificacion(){
        this.controlador?.visualizadorVista(this.controlador.vistaUtilidades.sectionVistaUtilidades, this.controlador.vistaListado.setcionVista)
    }
    
}