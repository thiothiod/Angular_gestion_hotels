import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddDemande } from './add-demande';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../../../services/client.service';
import { ChambreService } from '../../../services/chambre.service';
import { DemandeService } from '../../../services/demande.service';
import { of } from 'rxjs';
describe('AddDemande', () => {
  let component: AddDemande;
  let fixture: ComponentFixture<AddDemande>;

   const mockService = {
    getChambres: () => of([]),
    ajouterClient: () => of(true),
    ajouterDemande: () => of(true)
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddDemande],
      imports: [FormsModule],
      providers: [
        { provide: ClientService, useValue: mockService },
        { provide: ChambreService, useValue: mockService },
        { provide: DemandeService, useValue: mockService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AddDemande);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
