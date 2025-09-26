import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { FormulaireCommandeComponent } from './formulaire-commande.component';
import { CommandeService } from '../../services/commande.service';

describe('FormulaireCommandeComponent', () => {
  let component: FormulaireCommandeComponent;
  let fixture: ComponentFixture<FormulaireCommandeComponent>;
  let service: CommandeService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormulaireCommandeComponent, FormsModule],  // ✅ standalone → dans imports
      providers: [CommandeService]
    }).compileComponents();

    fixture = TestBed.createComponent(FormulaireCommandeComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(CommandeService);
    fixture.detectChanges();
  });

  it('devrait appeler ajouterCommande() du service lors de la soumission', () => {
    spyOn(service, 'ajouterCommande').and.callThrough();

    component.nomClient = 'David';
    component.produit = 'Lampe';
    component.quantite = 2;
    component.prix = 30;

    component.ajouter();

    expect(service.ajouterCommande).toHaveBeenCalledWith('David', 'Lampe', 2, 30);
  });

  it('devrait mettre à jour la liste après ajout', () => {
    const initial = service.compterCommandes();
    component.nomClient = 'Eva';
    component.produit = 'Canapé';
    component.quantite = 1;
    component.prix = 200;

    component.ajouter();

    expect(service.compterCommandes()).toBe(initial + 1);
  });
});
