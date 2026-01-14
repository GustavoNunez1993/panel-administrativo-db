export interface SolicitudHistorico {
  idUsuario?: number;
  ruc: string;
  div: string,
  nombreCompleto: string;
  correoElectronico: string;
  estado: string;
  cantidadPeticiones: string;
  peticionesRealizadas: string;
  peticionesExitosas: string;
  peticionesErroneas: string;
}