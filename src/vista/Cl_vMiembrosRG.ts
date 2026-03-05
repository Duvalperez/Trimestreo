import Cl_controlador from "../Cl_controlador";

export default class Cl_vMiembrosRG {
    private _inputNombre: HTMLInputElement;
    private _inputCargo: HTMLInputElement;
    private _btnRegistrar: HTMLButtonElement;
    private _btnRegresar:HTMLElement;
    private _sectionMiembrosRegistrados: HTMLDivElement;
    public _sectionRegistroMiembros:HTMLDivElement = document.getElementById('section-Miembros') as HTMLDivElement;
    public controlador: Cl_controlador | null = null;
    constructor(){
        this._inputNombre = document.getElementById("inputNombre") as HTMLInputElement;
        this._btnRegresar  = document.getElementById("BntSalidaSeccion1") as HTMLElement;
        this._inputCargo = document.getElementById("inputCargo") as HTMLInputElement;
        this._btnRegistrar = document.getElementById("btnRegistrar") as HTMLButtonElement;
        this._sectionMiembrosRegistrados = document.getElementById("ListadoMiembrosRegistrados") as HTMLDivElement;
        this._btnRegresar.onclick = () => this.controlador?.visualizadorVista(this.controlador.vistaMiembros._sectionRegistroMiembros, this.controlador.vistaUtilidades.sectionVistaUtilidades)
        this._btnRegistrar.onclick = () => this.registrarMiembro();
    }
        private miembrosRegistrados():void{
        this._sectionMiembrosRegistrados.innerHTML = "";
        const listaMiembros = this.controlador?.MiembrosRegistrados();
        listaMiembros?.forEach(miembro => {
            this._sectionMiembrosRegistrados.innerHTML += `
            <div id="miembro">
                <img src="recursos/usuario.png" alt="Miembro" id="imgMiembro" style="width: 30px; height: 30px;">
                <div class="miembro-info">
                    <p>${miembro.UserNombre}</p>
                    <p id="cargo">${miembro.UserTipo}</p>
                </div>
                <img src="recursos/papelera-de-reciclaje.png" alt="Eliminar" id="imgEliminar" style="width: 30px; height: 30px; ">
            </div>
            `;
        });

    }

    private registrarMiembro(): void {
       
        const nombre = this._inputNombre.value;
        const cargo = this._inputCargo.value;
        if (this.controlador) {
            this.controlador.agregarMiembro({ UserNombre: nombre, UserTipo: cargo });
            this.miembrosRegistrados();
        }
        
        this._inputNombre.value = "";
        this._inputCargo.value = "";
        this.controlador?.miebros()
    }
    


}