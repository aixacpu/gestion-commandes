import { TestBed } from '@angular/core/testing';
import { CommandeService } from './commande.service';

describe('CommandeService', () => {
  let service: CommandeService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CommandeService]
    });
    service = TestBed.inject(CommandeService);
  });

  it('devrait contenir au moins une commande initiale', () => {
    expect(service.obtenirCommandes().length).toBeGreaterThan(0);
  });

  it('devrait ajouter une commande', () => {
    const initial = service.compterCommandes();
    service.ajouterCommande('TestClient', 'TestProduit', 2, 10);
    expect(service.compterCommandes()).toBe(initial + 1);
  });

  it('devrait retourner le bon nombre de commandes', () => {
    expect(service.compterCommandes()).toEqual(service.obtenirCommandes().length);
  });
});
