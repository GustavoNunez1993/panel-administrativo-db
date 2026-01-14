export interface Usuario {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  active: boolean;
  cajas: number[];
  filiales: number[];
}
