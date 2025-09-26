import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListeCommandesComponent } from './liste-commandes.component';
import { CommandeService } from '../../services/commande.service';
import { TotalPipe } from '../../pipes/total.pipe';
import { By } from '@angular/platform-browser';

describe('ListeCommandesComponent', () => {
  let component: ListeCommandesComponent;
  let fixture: ComponentFixture<ListeCommandesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListeCommandesComponent, TotalPipe],
      providers: [CommandeService]
    }).compileComponents();

    fixture = TestBed.createComponent(ListeCommandesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('devrait afficher la liste des commandes initiales', () => {
    const items = fixture.debugElement.queryAll(By.css('li'));
    expect(items.length).toBeGreaterThan(0);
  });
});
