import { TypeChambre } from './type.enum';

export interface Chambre {
  code: string;
  numero: number;
  type: TypeChambre;
}
