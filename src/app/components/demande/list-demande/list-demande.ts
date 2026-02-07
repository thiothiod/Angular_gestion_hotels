import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DemandeService } from '../../../services/demande.service';
import { DemandeReservation } from '../../../models/demande-reservation.model';
import { Statut } from '../../../models/statut.enum';
import { FiltreComponent } from '../filtre/filtre';
import { ModalComponent } from '../../../shared/modal/modal';
import { ClientService } from '../../../services/client.service';

@Component({
  selector: 'app-list-demande',
  standalone: true,
  imports: [CommonModule, FiltreComponent, ModalComponent],
  templateUrl: './list-demande.html',
  styleUrls: ['./list-demande.css']
})
export class ListDemandeComponent implements OnInit {
selectedDemande: DemandeReservation | null = null;
allerAjouter() {
  this.router.navigate(['/add-demande']);
}

  demandes: DemandeReservation[] = [];
  statutFiltre: string = '';
  clientsMap: { [tel: string]: string } = {};

  constructor(private demandeService: DemandeService, private router: Router, private clientService: ClientService) {}

  ngOnInit(): void {
    this.chargerDemandes();
  }

  chargerDemandes() {
    this.demandeService.getDemandes()
      .subscribe(data => this.demandes = data);
    // load clients to map
    this.clientService.getClients().subscribe(list => {
      this.clientsMap = {};
      list.forEach(c => this.clientsMap[c.tel] = `${c.prenom} ${c.nom}`);
    });
  }

  filtrer(statut: string) {
    if (!statut) {
      this.chargerDemandes();
    } else {
      this.demandeService.getDemandesParStatut(statut as Statut)
        .subscribe(data => this.demandes = data);
    }
  }

  modifierDemande(demande: DemandeReservation) {
    this.router.navigate(['/add-demande'], { queryParams: { id: demande.id } });
  }

  voirDetails(demande: DemandeReservation) {
    this.selectedDemande = demande;
  }

  closeDetails() {
    this.selectedDemande = null;
  }
}

