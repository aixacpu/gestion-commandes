import { Injectable } from '@angular/core';

export interface Commande {
  nomClient: string;
  produit: string;
  quantite: number;
  prix: number;
}

@Injectable({
  providedIn: 'root'
})
export class CommandeService {
  private commandes: Commande[] = [
    { nomClient: 'Alice', produit: 'Chaise', quantite: 2, prix: 50 },
    { nomClient: 'Bob', produit: 'Table', quantite: 1, prix: 120 }
  ];

  obtenirCommandes(): Commande[] {
    return this.commandes;
  }

  ajouterCommande(nomClient: string, produit: string, quantite: number, prix: number) {
    this.commandes.push({ nomClient, produit, quantite, prix });
  }

  compterCommandes(): number {
    return this.commandes.length;
  }
}
