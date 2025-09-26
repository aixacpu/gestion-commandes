import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';   // ✅ pour *ngFor
import { CommandeService, Commande } from '../../services/commande.service';
import { TotalPipe } from '../../pipes/total.pipe';  // ✅ pipe

@Component({
  selector: 'app-liste-commandes',
  templateUrl: './liste-commandes.component.html',
  styleUrls: ['./liste-commandes.component.css'],
  standalone: true,
  imports: [CommonModule, TotalPipe]  // ✅ ajoute CommonModule + pipe
})
export class ListeCommandesComponent implements OnInit {
  commandes: Commande[] = [];

  constructor(private commandeService: CommandeService) {}

  ngOnInit() {
    this.commandes = this.commandeService.obtenirCommandes();
  }
}
