import { computed, Injectable, signal } from '@angular/core';

export interface Produit {
  id: number;
  nom: string;
  prix: number;
}

@Injectable({ providedIn: 'root' })
export class Cart {
  readonly articles = signal<Produit[]>([]);
  readonly total = computed(() =>
    this.articles().reduce((somme, produit) => somme + produit.prix, 0),
  );

  vider(): void {
    this.articles.set([]);
  }
}
