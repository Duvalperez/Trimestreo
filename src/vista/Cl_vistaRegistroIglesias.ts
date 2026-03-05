import Cl_controlador from "../Cl_controlador.js";


export default class Cl_RegistroIglesias{
    public VistaRegistrosStyle:HTMLDivElement = document.getElementById('styleRegister') as HTMLDivElement;
    private iglesiaNombre:HTMLInputElement;
    private iglesiaDistrito:HTMLInputElement;
    private iglesiaPassword:HTMLInputElement;
    private btnInicioSeccion:HTMLButtonElement;
    private btnAgregarIglesia: HTMLButtonElement;
    public controlador: Cl_controlador | null = null;
    constructor() {

        this.iglesiaNombre = document.getElementById("IglesiaNombre") as HTMLInputElement;
        this.iglesiaDistrito = document.getElementById("IglesiaDistrito") as HTMLInputElement;
        this.iglesiaPassword = document.getElementById("IglesiaPassword") as HTMLInputElement;
        this.btnAgregarIglesia = document.getElementById("A") as HTMLButtonElement;
        this.btnInicioSeccion = document.getElementById("btnInicioSeccion") as HTMLButtonElement;
        this.btnInicioSeccion.onclick = () => this.inicioSeccion();
        this.btnAgregarIglesia.onclick = () => this.agregarIglesiaDTBS();
        console.log("Vista de registro de iglesias inicializada");
    }


    agregarIglesia():{nombre:string,distrito:string,pasword:string}{
        return {
            nombre: this.iglesiaNombre.value,
            distrito: this.iglesiaDistrito.value,
            pasword: this.iglesiaPassword.value
        }
    }
    inicioSeccion(){
        if(this.iglesiaNombre.value == "Filadelfia" && this.iglesiaPassword.value == "Distrito"){
            console.log("Inicio de sesión exitoso");
            this.btnAgregarIglesia.click();
        }else{
            console.log("Nombre de iglesia o contraseña incorrectos");
        }
    }
    public agregarIglesiaDTBS(){
        
       this.controlador!.agregarIglesia(this.agregarIglesia());
       this.controlador?.visualizadorVista(this.controlador.vista.VistaRegistrosStyle, this.controlador.vistaUtilidades.sectionVistaUtilidades)
    }


    
}