import Cl_controlador from "../Cl_controlador.js";
import Cl_mMiembros from "../Cl_mMiembros.js";
export default class Cl_vListadoPredicaciones {
    private sectionCambios: HTMLDivElement;
    private sectionListado: HTMLDivElement;
    private generarListas: HTMLButtonElement;
    
    private ordentList: HTMLDivElement;
    public setcionVista: HTMLDivElement = document.getElementById('Registros-Movimientos') as HTMLDivElement;
    public _btnRegresar:HTMLElement;
    private dias: string[] = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    private TemMeses: string[] = []
    private trimestre: string[] = ['I', "II", "III", "IV"];
    private predicadoresList: any[] = [];
    private prevTrimestre: HTMLElement;
    private nextTrimestre: HTMLElement;
    private prevDia: HTMLElement;
    private nextDia: HTMLElement;

    private dia: number = -1;
    private subtrimestre: number = -1;
    private trimestree: number = 0;
    public controlador: Cl_controlador | null = null;
    constructor() {
        this._btnRegresar  = document.getElementById("BntSalidaSeccion") as HTMLElement;
        this.sectionCambios = document.getElementById("cambios_listados") as HTMLDivElement;
        this.sectionListado = document.getElementById("listasOrdenadas") as HTMLDivElement;
        this.ordentList = document.getElementById('OrdenList') as HTMLDivElement;
        this.generarListas = document.getElementById("listadoCompleto") as HTMLButtonElement
       this._btnRegresar.onclick =()=>{
        this.controlador?.visualizadorVista(this.controlador.vistaListado.setcionVista, this.controlador.vistaUtilidades.sectionVistaUtilidades)
       }

        this.generarListas.onclick = () => {
            this.predicadores()
            this.controlador?.visualizadorVista(this.controlador.vistaListado.setcionVista,this.controlador.vistaPlantillaFinal.VistaPlantillaFinal)
        }



    }

    impresionBotones(): void {
        this.sectionCambios.innerHTML = `
    <div  id="opcionesCambio">
     <div id="contListados">
     <a id="prev_trimestre">  <img src="recursos/flecha-correcta.png" alt="" style="width: 40px; height: 40px; transform: scaleX(-1);">
        </a>
       <h1>Trimestre <span id="trimestre"></span></h1>
        <a id="next_trimestre">  <img src="recursos/flecha-correcta.png" alt="" style="width: 40px; height: 40px;">
        </a>
        </div>
        <div id="contListados">
        <a id="prev_dia">  <img src="recursos/flecha-correcta.png" alt="" style="width: 40px; height: 40px; transform: scaleX(-1);">
        </a>
        <h1> <span id="Dia"></span></h1>
        <a id="next_dia">  <img src="recursos/flecha-correcta.png" alt="" style="width: 40px; height: 40px;">
       </a>
       </div>
    </div>
       `
        this.prevTrimestre = document.getElementById("prev_trimestre") as HTMLElement;
        this.nextTrimestre = document.getElementById("next_trimestre") as HTMLElement;
        this.prevDia = document.getElementById("prev_dia") as HTMLElement;
        this.nextDia = document.getElementById("next_dia") as HTMLElement;


        this.prevTrimestre.addEventListener("click", () => {

            this.subtrimestre--;
            if (this.subtrimestre < 0) {
                this.subtrimestre = 3;
            }

            const trimestreElement = document.getElementById("trimestre") as HTMLElement;
            trimestreElement.textContent = this.trimestre[this.subtrimestre];
            this.actualizacionListado(this.dias[this.dia], this.trimestre[this.subtrimestre]);

        });
        this.nextTrimestre.addEventListener("click", () => {

            this.subtrimestre++
            if (this.subtrimestre >= this.trimestre.length) {
                this.subtrimestre = 0;
            }



            const trimestreElement = document.getElementById("trimestre") as HTMLElement;
            trimestreElement.textContent = this.trimestre[this.subtrimestre];
            this.actualizacionListado(this.dias[this.dia], this.trimestre[this.subtrimestre]);

        });
        this.prevDia.addEventListener("click", () => {
            this.dia--;
            if (this.dia < 0) {
                this.dia = 6;
            }
            const diaElement = document.getElementById("Dia") as HTMLElement;
            diaElement.textContent = this.dias[this.dia];
            this.actualizacionListado(this.dias[this.dia], this.trimestre[this.trimestree]);

        });
        this.nextDia.addEventListener("click", () => {
            this.dia++;
            if (this.dia >= this.dias.length) {
                this.dia = 0;
            }
            const diaElement = document.getElementById("Dia") as HTMLElement;
            diaElement.textContent = this.dias[this.dia];
            this.actualizacionListado(this.dias[this.dia], this.trimestre[this.trimestree]);

        });
        this.nextDia.click()
        this.nextTrimestre.click()
      

    }


    actualizacionListado(dia: string | undefined, trimestre: string | undefined): void {

        switch (trimestre) {
            case 'I':
                this.trimestree = 0;
                this.TemMeses = ['Enero', 'Febrero', 'Marzo']
                break;
            case 'II':
                this.trimestree = 3;
                this.TemMeses = ['Abril', 'Mayo', 'Junio']
                break;
            case 'III':
                this.trimestree = 6;
                this.TemMeses = ['Julio', 'Agosto', 'Septiembre']
                break;
            case 'IV':
                this.trimestree = 9;
                this.TemMeses = ['Octubre', 'Noviembre', 'Diciembre']
                break;

        }
        switch (dia) {
            case 'Domingo':
                this.dia = 0;
                break;
            case 'Lunes':
                this.dia = 1;
                break;
            case 'Martes':
                this.dia = 2;
                break;
            case 'Miércoles':
                this.dia = 3;
                break;
            case 'Jueves':
                this.dia = 4;
                break;
            case 'Viernes':
                this.dia = 5;
                break;
            case 'Sábado':
                this.dia = 6;
                break;
        }
        this.controlador?.obtenerAldias(this.trimestree, this.dia);
        this.diasOperativos();
    }

    personasPredicacion(){
       let miembros = this.controlador?.MiembrosRegistrados()
         console.log(miembros)
    }
    diasOperativos(): void {
        const diasOperativos = this.controlador?.diasDisponibles();
        let contadorDia = 0
        if (this.sectionListado.innerHTML != "") {
            this.sectionListado.innerHTML = "";
        }
        let i = 0;
        for (const dia of diasOperativos!) {
            if (dia > contadorDia) {
                contadorDia = dia
                this.sectionListado.innerHTML += `
            
              <div id="contDia">  
            <img src="./recursos/cuenta.png" style="width: 50px; height: 50px;" alt="Imagen de fondo">
              <p>${dia} ${this.TemMeses[i]} </p><input name='${dia} ${this.TemMeses[i]}' type="text" class='Predicadores' placeholder="Dia de Predicacion" > 
              </div>
            
            `;


            }
            else {
                i++
                contadorDia = dia
                this.sectionListado.innerHTML += `
            
               <div id="contDia">
                <img src="./recursos/cuenta.png" style="width: 50px; height: 50px;" alt="Imagen de fondo">
                <p>${dia} ${this.TemMeses[i]} </p><input name='${dia} ${this.TemMeses[i]}' class='Predicadores'  type="text" placeholder="Dia de Predicacion"> 
               </div>
            
            `;
            }

        }
    }
    predicadores() {
        let predicadores = document.querySelectorAll('.Predicadores')
        this.predicadoresList = []
        this.ordentList.innerHTML = ``
        predicadores.forEach(input => {
            this.predicadoresList.push({ nombre: `${input.value}`, fecha: `${input.name}` })
            console.log(this.predicadoresList)

        });
        this.predicadoresList.forEach(element => {
            this.ordentList.innerHTML += `
                <br> ${element.nombre}, ${element.fecha}
            
            `
        });

    }





}