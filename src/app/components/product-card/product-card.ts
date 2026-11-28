import { Component, input, output } from '@angular/core';
import { Produit } from '../../services/panier';

@Component({
  selector: 'app-product-card',
  styleUrl: './product-card.scss',
  templateUrl: './product-card.html',
})
export class ProductCard {
  readonly produit = input.required<Produit>();
  readonly ajout = output<Produit>();

  ajouter(): void {
    this.ajout.emit(this.produit());
  }
}
