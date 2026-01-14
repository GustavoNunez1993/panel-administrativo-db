export interface DetallePedido {
  id: number;
  dCodInt: string | null;
  idCabecera: number;
  producto: string | null;
  cantidad: number;
  precioUnitario: number;
  cunidMed: string;
  dinfItem: string;
  iAfecIVA: string;
  dPropIVA: string;
  dTasaIVA: string;
}

export interface PedidoCompleto {
  numeroCupon: number;
  id: number;
  numeroPedidoInterno: string;
  fecha: string;
  iTiDE: number;
  tipOpe: number;
  detalles: DetallePedido[];
}
