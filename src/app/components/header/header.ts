import { Component, inject } from '@angular/core';
import { Cart } from '../../services/panier';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  readonly panier = inject(Cart);
}
