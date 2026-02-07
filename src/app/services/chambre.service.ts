import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Chambre } from '../models/chambre.model';
import { CHAMBRES } from '../mocks/chambres.mock';

@Injectable({
  providedIn: 'root'
})
export class ChambreService {

  private chambres: Chambre[] = CHAMBRES;

  getChambres(): Observable<Chambre[]> {
    return of(this.chambres);
  }

  getChambreByCode(code: string): Observable<Chambre | undefined> {
    return of(this.chambres.find(c => c.code === code));
  }
}

