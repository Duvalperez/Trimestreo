import Cl_controlador from "./Cl_controlador.js";
import Cl_mListas from "./Cl_mListas.js";
export default class Cl_index {
    constructor() {
        this.modelo = new Cl_mListas();
        this.controlador = new Cl_controlador(this.modelo);
        if (this.controlador) {
        }
    }
}
new Cl_index();
