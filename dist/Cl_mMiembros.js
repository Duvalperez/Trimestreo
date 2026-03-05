export default class Cl_mMiembros {
    constructor({ UserNombre, UserTipo }) {
        this.nombre = UserNombre,
            this.tipo = UserTipo;
    }
    set UserNombre(nombre) {
        this.nombre = nombre;
    }
    get UserNombre() {
        return this.nombre.toLocaleUpperCase().trim();
        ;
    }
    set UserTipo(tipo) {
        this.tipo = tipo;
    }
    get UserTipo() {
        return this.tipo.toLocaleUpperCase().trim();
    }
    toJSON() {
        return {
            UserNombre: this.nombre,
            UserTipo: this.tipo
        };
    }
}
