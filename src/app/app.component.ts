import { Component } from '@angular/core';
import { FormulaireCommandeComponent } from './components/formulaire-commande/formulaire-commande.component';
import { ListeCommandesComponent } from './components/liste-commandes/liste-commandes.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: true,
  imports: [FormulaireCommandeComponent, ListeCommandesComponent]  // ✅ plus RouterOutlet
})
export class AppComponent {
  title = 'gestion-commandes';
}
