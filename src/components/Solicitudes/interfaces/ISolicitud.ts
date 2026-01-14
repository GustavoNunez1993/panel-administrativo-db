export interface Solicitud {
    id?: number;
    ruc: string;
    div: string,
    nombreCompleto: string;
    correoElectronico: string;
    estado: string;
    motivoUsoSolicitud: string;
    espectativaUsoApi: string;
    direccionParticular: string;
    esFacturador: boolean;
    celular?: string;
    lugarEmisionSolicitud: string;
    experienciaPrevia: string;
    nombreFantasia: string,
    motivoRechazo?: string;
    userName?: string;
    pass?: string;
    limitarPeticiones:boolean;
    cantidadPeticiones:string
  }