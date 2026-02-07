import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListDemandeComponent } from './list-demande';
import { DemandeService } from '../../../services/demande.service';
import { of } from 'rxjs';

describe('ListDemandeComponent', () => {
  let component: ListDemandeComponent;
  let fixture: ComponentFixture<ListDemandeComponent>;

  const mockService = {
    getDemandes: () => of([]),
    getDemandesParStatut: () => of([])
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListDemandeComponent],
      providers: [
        { provide: DemandeService, useValue: mockService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ListDemandeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
