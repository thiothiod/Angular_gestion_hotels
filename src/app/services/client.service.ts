import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Client } from '../models/client.model';
import { CLIENTS } from '../mocks/clients.mock';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  private clients: Client[] = CLIENTS;

  getClients(): Observable<Client[]> {
    return of(this.clients);
  }

  getClientByTel(tel: string): Observable<Client | undefined> {
    return of(this.clients.find(c => c.tel === tel));
  }

  ajouterClient(client: Client): Observable<boolean> {
    const existe = this.clients.find(c => c.tel === client.tel);
    if (existe) {
      return of(false); // téléphone déjà utilisé
    }
    this.clients.push(client);
    return of(true);
  }
}
