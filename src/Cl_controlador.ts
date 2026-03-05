import Cl_mIglesia, { ICl_mIglesia } from "./Cl_mIglesia.js";
import Cl_mListas from "./Cl_mListas.js";
import Cl_mMiembros, { ICL_mMiembros } from "./Cl_mMiembros.js";
import Cl_vistaPlantillaFinal from "./vista/Cl_vistaPlantillaFinal.js";
import Cl_vistaRegistroIglesias from "./vista/Cl_vistaRegistroIglesias.js";
import Cl_vistaUtilidades from "./vista/Cl_vistaUtilidades.js";
import Cl_vListadoPredicaciones from "./vista/Cl_vListadoPredicaciones.js";
import Cl_vMiembrosRG from "./vista/Cl_vMiembrosRG.js";
import Cl_vOrganizacion from "./vista/Cl_vOrganizacion.js";

export default class Cl_controlador {
    private modelo: Cl_mListas;
    public vista: Cl_vistaRegistroIglesias;
    public vistaMiembros: Cl_vMiembrosRG;
    public vistaListado: Cl_vListadoPredicaciones;
    public vistaOrganizacion: Cl_vOrganizacion;
    public vistaUtilidades:Cl_vistaUtilidades;
    public vistaPlantillaFinal: Cl_vistaPlantillaFinal;
    constructor(modelo: Cl_mListas) {
        this.modelo = modelo;

        this.vista = new Cl_vistaRegistroIglesias();
        this.vista.controlador = this;

        this.vistaMiembros = new Cl_vMiembrosRG();
        this.vistaMiembros.controlador = this;

        this.vistaListado = new Cl_vListadoPredicaciones();
        this.vistaListado.controlador = this;

        this.vistaOrganizacion = new Cl_vOrganizacion();
        this.vistaOrganizacion.controlador = this;

        this.vistaUtilidades = new Cl_vistaUtilidades;
        this.vistaUtilidades.controlador = this;

        this.vistaPlantillaFinal = new Cl_vistaPlantillaFinal();
        this.vistaPlantillaFinal.controlador = this;
      
       
        console.log("Controlador inicializado");
        this.activarVistaRegistroListado();
        this.vista.VistaRegistrosStyle.style.display = 'block'
        this.vistaListado.setcionVista.style.display = 'none'
        this.vistaMiembros._sectionRegistroMiembros.style.display = 'none'
        this.vistaOrganizacion.sectionOrganizacionVista.style.display = 'none'
        this.vistaUtilidades.sectionVistaUtilidades.style.display = 'none'
        this.vistaPlantillaFinal.VistaPlantillaFinal.style.display = 'none'
    }
   
    activarVistaRegistroListado() {
        this.vistaListado.impresionBotones();
        this.vistaListado.diasOperativos();
       
       

    }
 
    agregarIglesia(datIglesia: ICl_mIglesia): void {
        this.modelo.agregarIglesia(new Cl_mIglesia(datIglesia));
    }
    agregarMiembro(datMiembro: ICL_mMiembros): void {
        this.modelo.agregarMiembro(new Cl_mMiembros(datMiembro));
        
    }
    miebros(){
        this.vistaOrganizacion.sectionOrganizacionImpresion()
    }
    MiembrosRegistrados() {
        return this.modelo.ListarMiembros();
    }
    obtenerAldias(k: number, d: number){
        this.modelo.diasDisponiblesPorTrimestre(k , d);
    }
    diasDisponibles() {
        return this.modelo.fechasActivaCalendario;
    }
    estructuraOrganizacion(){
      return this.modelo.Organizacion()
    }
    
    visualizadorVista(origen:HTMLDivElement,destino:HTMLDivElement){
       
            origen.style.display = 'none'
     
            destino.style.display = 'block'
        
    }
    



}
