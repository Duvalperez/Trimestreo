import Cl_controlador from "../Cl_controlador.js";

export default class Cl_vOrganizacion {
    private sectionOrganizacion: HTMLDivElement;
    private _btnRegresar: HTMLElement;
    public sectionOrganizacionVista: HTMLDivElement = document.getElementById('OrganigramaSection') as HTMLDivElement;
    public controlador: Cl_controlador | null = null;
    constructor() {
        this._btnRegresar = document.getElementById("BntSalidaSeccion2") as HTMLElement;
        this.sectionOrganizacion = document.getElementById("organizacion_orden") as HTMLDivElement;
        this._btnRegresar.onclick = () => this.controlador?.visualizadorVista(this.controlador.vistaOrganizacion.sectionOrganizacionVista, this.controlador.vistaUtilidades.sectionVistaUtilidades)
        


    }
    sectionOrganizacionImpresion(): void {
        google.charts.load('current', { packages: ["orgchart"] });
        google.charts.setOnLoadCallback(drawChart);
        const miembros = this.controlador?.estructuraOrganizacion();
        function drawChart() {
            var data = new google.visualization.DataTable();
            data.addColumn('string', 'Name');
            data.addColumn('string', 'Manager');
            data.addColumn('string', 'ToolTip');

            console.log(miembros);
            const duval = miembros
            data.addRows(duval);

            // Create the chart.
            var chart = new google.visualization.OrgChart(document.getElementById('organizacion_orden'));
            // Draw the chart, setting the allowHtml option to true for the tooltips.
            chart.draw(data, { 'allowHtml': true });
        }

    }
}