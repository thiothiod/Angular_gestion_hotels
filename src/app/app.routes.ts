import { Routes } from '@angular/router';
import { AddDemande } from './components/demande/add-demande/add-demande';
import { ListDemandeComponent } from './components/demande/list-demande/list-demande';
import { ChambresComponent } from './components/chambre/chambres';
import { ClientsComponent } from './components/client/clients';

export const routes: Routes = [
  { path: '', redirectTo: 'demandes', pathMatch: 'full' },
  { path: 'demandes', component: ListDemandeComponent },
  { path: 'chambres', component: ChambresComponent },
  { path: 'clients', component: ClientsComponent },
  { path: 'add-demande', component: AddDemande },
  { path: '**', redirectTo: 'demandes' }
];
