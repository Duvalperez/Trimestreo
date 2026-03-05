import Cl_controlador from "../Cl_controlador.js";

export default class Cl_vistaPlantillaFinal {
    public VistaPlantillaFinal: HTMLDivElement = document.getElementById("contGeneralPlantillaPlanificacion") as HTMLDivElement;
    private btnColor: HTMLDivElement;
    private colorBanner: HTMLElement;
    private GeneradorSelecColor: HTMLDivElement;
    private GeneradorSelecImg: HTMLDivElement;
    private espacioImg: HTMLDivElement;

    private colores: string[] = [
    // --- OSCUROS PROFUNDOS (Elegancia y nitidez) ---
    "#000000", "#1A1A1B", "#2D2D2D", "#191970", "#000080", 
    "#002147", "#1B1B3A", "#311432", "#2B1B17", "#0B4619",
    "#013220", "#2E4600", "#4B0082", "#3C0919", "#301934",

    // --- TONOS JOYA Y SATURADOS (Vibrantes) ---
    "#800000", "#8B0000", "#A52A2A", "#B22222", "#DC143C",
    "#C71585", "#8B008B", "#6A0DAD", "#483D8B", "#0000FF",
    "#0000CD", "#0047AB", "#00563B", "#008080", "#008B8B",

    // --- TIERRA Y NATURALES OSCUROS ---
    "#556B2F", "#6B8E23", "#8B4513", "#A0522D", "#D2691E",
    "#B8860B", "#5D4037", "#4E342E", "#3E2723", "#37474F",
    "#263238", "#455A64", "#546E7A", "#3E4E50", "#2F4F4F",

    // --- COLORES MODERNOS Y CYBER ---
    "#121212", "#1E1E1E", "#0D47A1", "#1B5E20", "#B71C1C",
    "#4A148C", "#880E4F", "#006064", "#E65100", "#BF360C",
    "#311B92", "#1A237E", "#01579B", "#004D40", "#33691E"
];
    private imgColecciontion: string[] = [
        "adventistaNaranja.png", "conquistadores.png","grupos.png","originalTrimestreoLog.png","SociedadJovenesJA.png","tradicional.png"
    ]

    public controlador: Cl_controlador | null = null;
    constructor() {
        this.btnColor = document.getElementById("btnColor") as HTMLDivElement;
        this.GeneradorSelecColor = document.getElementById("colorSelector") as HTMLDivElement;
        this.colorBanner = document.getElementById("bannerLateral") as HTMLElement;
        this.espacioImg = document.getElementById("imgIntegracion") as HTMLDivElement;
        this.GeneradorSelecImg = document.getElementById("imgSelector") as HTMLDivElement;
        this.generadorColor();
        this.generadorImg();

    }

    generadorColor() {
        this.GeneradorSelecColor.innerHTML = "";

        this.colores.forEach((color, index: number) => {
            this.GeneradorSelecColor.innerHTML += `  
                            <div class="contGenColor" id="btnColor_${index}" value="${color}" >
                                 <a style="background-color:${color};" ></a>
                                 
                            </div>  `;
        });
        this.colores.forEach((color, index: number) => {
            const element = document.getElementById(`btnColor_${index}`);
            element?.addEventListener("click", () => {
                this.bannerLaterial(color)
            });

        });
    }
    generadorImg() {
        this.GeneradorSelecImg.innerHTML = "";

        this.imgColecciontion.forEach((img, index: number) => {
            this.GeneradorSelecImg.innerHTML += `
                            <div class="contGenColor" id="btnImg_${index}" value="${img}" >
                                <img src="./recursos/logos/${img}" style="width: 50px;" alt="">
                            </div>  `;
        });
          this.imgColecciontion.forEach((img, index: number) => {
            const element = document.getElementById(`btnImg_${index}`);
            element?.addEventListener("click", () => {
                this.imgPlatilla(img)
            });

        });
    }
    bannerLaterial(color: string) {
        this.colorBanner.style.backgroundColor = `${color}`
    }
    imgPlatilla(img: string) {
        this.espacioImg.innerHTML = ` <img src="./recursos/logos/${img}" style="width: 100px;" alt="">
                           `
    }






}
