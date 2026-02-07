import { Chambre } from '../models/chambre.model';
import { TypeChambre } from '../models/type.enum';

export const CHAMBRES: Chambre[] = [
  {
    code: 'CH01',
    numero: 101,
    type: TypeChambre.SUITE
  },
  {
    code: 'CH02',
    numero: 102,
    type: TypeChambre.INDIVIDUEL
  },
  {
    code: 'CH03',
    numero: 201,
    type: TypeChambre.A_DEUX
  }
];
