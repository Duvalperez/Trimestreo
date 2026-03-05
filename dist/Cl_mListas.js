export default class Cl_mListas {
    constructor() {
        this.mMiembros = [];
        this.mMiembrosOrganizacion = [];
        this.mIglesia = [];
        this.fechasActivaCalendario = [];
    }
    agregarMiembro(miembro) {
        this.mMiembros.push(miembro);
        this.miembrosOrganizacion(miembro);
    }
    agregarIglesia(iglesia) {
        this.mIglesia.push(iglesia);
        console.log(this.mIglesia);
    }
    ListarMiembros() {
        return this.mMiembros;
    }
    obtenerIglesias() {
        return this.mIglesia;
    }
    diasDisponiblesPorTrimestre(k, d) {
        if (this.fechasActivaCalendario.length > 0) {
            this.fechasActivaCalendario = [];
        }
        const diasSemana = ['Domingo', "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
        for (var j = 1; j <= 3; j++) {
            const TotalDiasDiponibles = new Date(2026, k + 1, 0).getDate();
            for (var i = 1; i <= TotalDiasDiponibles; i++) {
                const fecha = new Date(2026, k, i);
                if (fecha.getDay() == d) {
                    this.fechasActivaCalendario.push(fecha.getDate());
                }
            }
            k++;
        }
    }
    miembrosOrganizacion(miembro) {
        let indiceCuerpo = this.mMiembrosOrganizacion.findIndex(row => row[0].v === 'CUERPO ANCIANOS');
        for (let i = 0; i < this.mMiembros.length; i++) {
            if (!this.mMiembrosOrganizacion.some(row => row[0].f.includes(miembro.UserTipo))) {
                switch (miembro.UserTipo) {
                    case "PASTOR":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, '', '']);
                        break;
                    case "PRIMER ANCIANO":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'PASTOR', '']);
                        break;
                    case "ANCIANO":
                        if (indiceCuerpo === -1) {
                            this.mMiembrosOrganizacion.push([{ v: `CUERPO ANCIANOS`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">CUERPO DE ANCIANOS</div>` }, 'PRIMER ANCIANO', '']);
                        }
                        else {
                            this.mMiembrosOrganizacion[indiceCuerpo][0].f += `${miembro.UserNombre}<div style="font-size:12px; border-top:1px dashed #eee;"></div>`;
                        }
                        break;
                    case "SECRETARIO":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'PRIMER ANCIANO', '']);
                        break;
                    case "TESORERO":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'PRIMER ANCIANO', '']);
                        break;
                    case "DIR DE DIACONOS":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'CUERPO ANCIANOS', '']);
                        break;
                    case "DIR DE DIACONISAS":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'CUERPO ANCIANOS', '']);
                        break;
                    case "DIR ESCUELA SABATICA":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'CUERPO ANCIANOS', '']);
                        break;
                    case "DIR MINISTERIOS PERSONALES":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'CUERPO ANCIANOS', '']);
                        break;
                    case "DIR JA":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'CUERPO ANCIANOS', '']);
                        break;
                    case "DIR CONQUISTADORES":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'DIR JA', '']);
                        break;
                    case "DIR AVENTUREROS":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'DIR JA', '']);
                        break;
                    case "DIR COMUNICACIONES":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'SECRETARIO', '']);
                        break;
                    case "DIR MAYORDOMIA":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'TESORERO', '']);
                        break;
                    case "DIR SALUD":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'CUERPO ANCIANOS', '']);
                        break;
                    case "MINISTERIO DEL NIÑO":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'CUERPO ANCIANOS', '']);
                        break;
                    case "MINISTERIO DE LA MUJER":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'CUERPO ANCIANOS', '']);
                        break;
                    case "DIR MUSICA":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'CUERPO ANCIANOS', '']);
                        break;
                    case "DIR LIBERTAD RELIGIOSA":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'PASTOR', '']);
                        break;
                    case "DIR PUBLICACIONES":
                        this.mMiembrosOrganizacion.push([{ v: `${miembro.UserTipo}`, f: `${miembro.UserNombre}<div style="color:red; font-style:italic">${miembro.UserTipo}</div>` }, 'DIR MINISTERIOS PERSONALES', '']);
                        break;
                    default:
                        break;
                }
            }
        }
    }
    Organizacion() {
        return (this.mMiembrosOrganizacion);
    }
}
