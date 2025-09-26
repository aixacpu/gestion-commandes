import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListeCommandesComponent } from './liste-commandes.component';
import { CommandeService } from '../../services/commande.service';

describe('ListeCommandesComponent', () => {
  let component: ListeCommandesComponent;
  let fixture: ComponentFixture<ListeCommandesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeCommandesComponent],  // ✅ standalone → dans imports
      providers: [CommandeService]
    }).compileComponents();

    fixture = TestBed.createComponent(ListeCommandesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('devrait afficher la liste des commandes initiales', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('li').length).toBeGreaterThan(0);
  });
});
