import { Component, inject, signal } from '@angular/core';
import { Cart, Produit } from '../../services/panier';
import { ProductCard } from '../product-card/product-card';

@Component({
  imports: [ProductCard],
  selector: 'app-catalogue',
  styleUrl: './catalogue.scss',
  templateUrl: './catalogue.html',
})
export class Catalogue {
  private readonly panier = inject(Cart);

  readonly produits = signal<Produit[]>([
    { id: 1, nom: 'Casque audio', prix: 249 },
    { id: 2, nom: 'Souris sans fil', prix: 89 },
    { id: 3, nom: 'Clavier mécanique', prix: 399 },
    { id: 4, nom: 'Tapis de souris', prix: 49 },
  ]);

  ajouter(produit: Produit): void {
    this.panier.articles.update((liste) => [...liste, produit]);
  }
}
