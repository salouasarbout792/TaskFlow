import { Component, input, inject } from '@angular/core';
import { PanierService } from '../services/panier';

export interface Produit {
  id: number;
  nom: string;
  prix: number;
}

@Component({
  selector: 'app-produit-card',
  standalone: true,
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  produit = input.required<Produit>();

  private panier = inject(PanierService);

  ajouterAuPanier() {
    this.panier.ajouter(this.produit());
  }
}