import { DemandeReservation } from '../models/demande-reservation.model';
import { Statut } from '../models/statut.enum';

export const DEMANDES: DemandeReservation[] = [
  {
    id: 1,
    dateDebut: new Date('2026-06-01'),
    dateFin: new Date('2026-06-05'),
    dateReservation: new Date(),
    statut: Statut.EN_ATTENTE,
    clientTel: '770000001',
    chambreCode: 'CH01'
  },
  {
    id: 2,
    dateDebut: new Date('2026-06-10'),
    dateFin: new Date('2026-06-12'),
    dateReservation: new Date(),
    statut: Statut.ACCEPTER,
    clientTel: '770000002',
    chambreCode: 'CH02'
  }
];
