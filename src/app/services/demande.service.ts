import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DemandeReservation } from '../models/demande-reservation.model';
import { DEMANDES } from '../mocks/demandes.mock';
import { Statut } from '../models/statut.enum';

@Injectable({
  providedIn: 'root'
})
export class DemandeService {

  private demandes: DemandeReservation[] = DEMANDES;

  getDemandes(): Observable<DemandeReservation[]> {
    return of(this.demandes);
  }

  getDemandeById(id: number): Observable<DemandeReservation | undefined> {
    return of(this.demandes.find(d => d.id === id));
  }

  updateDemande(updated: DemandeReservation): Observable<boolean> {
    const idx = this.demandes.findIndex(d => d.id === updated.id);
    if (idx === -1) return of(false);
    // simple validation
    if (updated.dateFin <= updated.dateDebut) return of(false);
    this.demandes[idx] = { ...updated };
    return of(true);
  }

  getDemandesParStatut(statut: Statut): Observable<DemandeReservation[]> {
    return of(this.demandes.filter(d => d.statut === statut));
  }

  ajouterDemande(demande: DemandeReservation): Observable<boolean> {
    // règle : date fin > date début
    if (demande.dateFin <= demande.dateDebut) {
      return of(false);
    }

    demande.id = this.demandes.length + 1;
    this.demandes.push(demande);
    return of(true);
  }
}
