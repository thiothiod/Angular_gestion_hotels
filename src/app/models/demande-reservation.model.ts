import { Statut } from './statut.enum';

export interface DemandeReservation {
  id: number;
  dateDebut: Date;
  dateFin: Date;
  dateReservation: Date;
  statut: Statut;

  clientTel: string;   // lien avec Client
  chambreCode: string; // lien avec Chambre
}
