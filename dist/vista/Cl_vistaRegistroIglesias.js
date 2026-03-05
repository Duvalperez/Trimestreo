export default class Cl_RegistroIglesias {
    constructor() {
        this.VistaRegistrosStyle = document.getElementById('styleRegister');
        this.controlador = null;
        this.iglesiaNombre = document.getElementById("IglesiaNombre");
        this.iglesiaDistrito = document.getElementById("IglesiaDistrito");
        this.iglesiaPassword = document.getElementById("IglesiaPassword");
        this.btnAgregarIglesia = document.getElementById("A");
        this.btnInicioSeccion = document.getElementById("btnInicioSeccion");
        this.btnInicioSeccion.onclick = () => this.inicioSeccion();
        this.btnAgregarIglesia.onclick = () => this.agregarIglesiaDTBS();
        console.log("Vista de registro de iglesias inicializada");
    }
    agregarIglesia() {
        return {
            nombre: this.iglesiaNombre.value,
            distrito: this.iglesiaDistrito.value,
            pasword: this.iglesiaPassword.value
        };
    }
    inicioSeccion() {
        if (this.iglesiaNombre.value == "Filadelfia" && this.iglesiaPassword.value == "Distrito") {
            console.log("Inicio de sesión exitoso");
            this.btnAgregarIglesia.click();
        }
        else {
            console.log("Nombre de iglesia o contraseña incorrectos");
        }
    }
    agregarIglesiaDTBS() {
        this.controlador.agregarIglesia(this.agregarIglesia());
        this.controlador?.visualizadorVista(this.controlador.vista.VistaRegistrosStyle, this.controlador.vistaUtilidades.sectionVistaUtilidades);
    }
}
