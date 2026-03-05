export interface ICl_mIglesia {
    nombre: string;
    distrito: string;
    pasword: string;
}
export default class Cl_mIglesia {
    private _nombre: string;
    private _distrito: string;
    private _pasword: string;
    constructor({ nombre, distrito, pasword }: ICl_mIglesia) {
        this._nombre = nombre;
        this._distrito = distrito;
        this._pasword = pasword;
    }
    set nombre(nombre: string) {
        this._nombre = nombre.toLocaleUpperCase();
    }
    get nombre(): string {
        return this._nombre;
    }
    set distrito(distrito: string) {
        this._distrito = distrito.toLocaleUpperCase();
    }
    get distrito(): string {
        return this._distrito;
    }
    set pasword(pasword: string) {
        this._pasword = pasword;
    }
    get pasword(): string {
        return this._pasword;
    }
    toJSON(): ICl_mIglesia {
        return {
            nombre: this.nombre,
            distrito: this.distrito,
            pasword: this.pasword
        };
    }
}


