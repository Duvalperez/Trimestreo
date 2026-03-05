export interface ICL_mMiembros{
    UserNombre:string;
    UserTipo:string;
}
export default class Cl_mMiembros {
    private nombre:string;
    private tipo:string;
    constructor({UserNombre,UserTipo}:ICL_mMiembros){
        this.nombre = UserNombre,
        this.tipo = UserTipo   
    }
    set UserNombre(nombre:string){
        this.nombre = nombre;
    }
    get UserNombre():string{
        return this.nombre.toLocaleUpperCase().trim();;
    }
    set UserTipo(tipo:string){
        this.tipo = tipo;
    }
    get UserTipo():string{
        return this.tipo.toLocaleUpperCase().trim();
    }
    toJSON():ICL_mMiembros{
        return{
            UserNombre:this.nombre,
            UserTipo:this.tipo
        }
    }
}