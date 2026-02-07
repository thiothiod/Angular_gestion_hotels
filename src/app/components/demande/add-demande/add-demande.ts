import { Component, NgModule, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { ClientService } from '../../../services/client.service';
import { ChambreService } from '../../../services/chambre.service';
import { DemandeService } from '../../../services/demande.service';
import { Chambre } from '../../../models/chambre.model';
import { Statut } from '../../../models/statut.enum';
import { NgModel } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-add-demande',
  imports: [FormsModule, CommonModule] ,
  templateUrl: './add-demande.html',
  styleUrl: './add-demande.css',
})
export class AddDemande implements OnInit {

  // propriétés pour le formulaire

  // client
  nom: string = '';
  prenom: string = '';
  tel: string = '';
  //DEMANDE
   dateDebut!: Date;
  dateFin!: Date;
  chambreCode = '';

  // liste des chambres pour le select
  chambres: Chambre[] = [];
  message='';
  editingId: number | null = null;

  constructor(
    private clientService: ClientService,
    private chambreService: ChambreService,
    private demandeService: DemandeService,
    private router: Router
    , private route: ActivatedRoute
  ) {}


ngOnInit(): void {
  this.chambreService.getChambres()
    .subscribe(data => {
      this.chambres = data;
      console.log(this.chambres); // 👈 DEBUG
    });

  // check for edit id in query params
  this.route.queryParams.subscribe(params => {
    const id = params['id'];
    if (id) {
      const numId = parseInt(id, 10);
      this.demandeService.getDemandeById(numId).subscribe(d => {
        if (d) {
          this.editingId = d.id;
          this.dateDebut = new Date(d.dateDebut);
          this.dateFin = new Date(d.dateFin);
          this.chambreCode = d.chambreCode;
          // load client data to fields
          this.clientService.getClientByTel(d.clientTel).subscribe(c => {
            if (c) {
              this.nom = c.nom;
              this.prenom = c.prenom;
              this.tel = c.tel;
            }
          });
        }
      });
    }
  });
}
  enregistrer(){
      if (!this.nom || !this.prenom || !this.tel ||
        !this.dateDebut || !this.dateFin || !this.chambreCode) {
      this.message = 'Tous les champs sont obligatoires';
      return;
    }

   if (this.dateFin <= this.dateDebut) {
      this.message = 'La date de fin doit être supérieure à la date de début';
      return;
    }

    // If editing, update demande and ensure client exists (or add)
    const saveClient$ = (cb: () => void) => {
      this.clientService.getClientByTel(this.tel).subscribe(existing => {
        if (existing) {
          cb();
        } else {
          this.clientService.ajouterClient({ nom: this.nom, prenom: this.prenom, tel: this.tel })
            .subscribe(ok => {
              if (ok) cb();
              else this.message = 'Erreur lors de l\'ajout du client';
            });
        }
      });
    };

    saveClient$(() => {
      if (this.editingId) {
        this.demandeService.updateDemande({
          id: this.editingId,
          dateDebut: this.dateDebut,
          dateFin: this.dateFin,
          dateReservation: new Date(),
          statut: Statut.EN_ATTENTE,
          clientTel: this.tel,
          chambreCode: this.chambreCode
        }).subscribe(result => {
          if (result) {
            this.message = 'Demande modifiée avec succès';
            this.router.navigate(['/demandes']);
          } else {
            this.message = 'Erreur lors de la modification';
          }
        });
      } else {
        this.demandeService.ajouterDemande({
          id: 0,
          dateDebut: this.dateDebut,
          dateFin: this.dateFin,
          dateReservation: new Date(),
          statut: Statut.EN_ATTENTE,
          clientTel: this.tel,
          chambreCode: this.chambreCode
        }).subscribe(result => {
          if (result) {
            this.message = 'Demande enregistrée avec succès';
            this.router.navigate(['/demandes']);
          } else {
            this.message = 'Erreur lors de l’enregistrement';
          }
        });
      }
    });
  }

  

}
