// src/types/Persona.ts

export interface Persona {
  id: number;
  ruc: string;
  nombreCompleto: string;
  categoria: string;
  div: string;
  esFacturador: boolean;
  estado: string;
  direccionParticular?: string;
  celular?: string;
  correoElectronico?: string;
  nombreFantasia?: string;
}
