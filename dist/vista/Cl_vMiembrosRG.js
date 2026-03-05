export default class Cl_vMiembrosRG {
    constructor() {
        this._sectionRegistroMiembros = document.getElementById('section-Miembros');
        this.controlador = null;
        this._inputNombre = document.getElementById("inputNombre");
        this._btnRegresar = document.getElementById("BntSalidaSeccion1");
        this._inputCargo = document.getElementById("inputCargo");
        this._btnRegistrar = document.getElementById("btnRegistrar");
        this._sectionMiembrosRegistrados = document.getElementById("ListadoMiembrosRegistrados");
        this._btnRegresar.onclick = () => this.controlador?.visualizadorVista(this.controlador.vistaMiembros._sectionRegistroMiembros, this.controlador.vistaUtilidades.sectionVistaUtilidades);
        this._btnRegistrar.onclick = () => this.registrarMiembro();
    }
    miembrosRegistrados() {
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
    registrarMiembro() {
        const nombre = this._inputNombre.value;
        const cargo = this._inputCargo.value;
        if (this.controlador) {
            this.controlador.agregarMiembro({ UserNombre: nombre, UserTipo: cargo });
            this.miembrosRegistrados();
        }
        this._inputNombre.value = "";
        this._inputCargo.value = "";
        this.controlador?.miebros();
    }
}
