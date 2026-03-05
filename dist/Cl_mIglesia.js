export default class Cl_mIglesia {
    constructor({ nombre, distrito, pasword }) {
        this._nombre = nombre;
        this._distrito = distrito;
        this._pasword = pasword;
    }
    set nombre(nombre) {
        this._nombre = nombre.toLocaleUpperCase();
    }
    get nombre() {
        return this._nombre;
    }
    set distrito(distrito) {
        this._distrito = distrito.toLocaleUpperCase();
    }
    get distrito() {
        return this._distrito;
    }
    set pasword(pasword) {
        this._pasword = pasword;
    }
    get pasword() {
        return this._pasword;
    }
    toJSON() {
        return {
            nombre: this.nombre,
            distrito: this.distrito,
            pasword: this.pasword
        };
    }
}
