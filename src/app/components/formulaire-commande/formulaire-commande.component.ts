import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';   // ✅ pour ngModel
import { CommandeService } from '../../services/commande.service';

@Component({
  selector: 'app-formulaire-commande',
  templateUrl: './formulaire-commande.component.html',
  styleUrls: ['./formulaire-commande.component.css'],
  standalone: true,
  imports: [FormsModule]   // ✅ ajoute FormsModule
})
export class FormulaireCommandeComponent {
  nomClient = '';
  produit = '';
  quantite!: number;
  prix!: number;

  constructor(private commandeService: CommandeService) {}

  ajouter() {
    if (this.nomClient && this.produit && this.quantite && this.prix) {
      this.commandeService.ajouterCommande(
        this.nomClient,
        this.produit,
        this.quantite,
        this.prix
      );
      this.nomClient = '';
      this.produit = '';
      this.quantite = 0;
      this.prix = 0;
    }
  }
}
