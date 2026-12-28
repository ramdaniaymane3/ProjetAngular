import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Catalogue } from './components/catalogue/catalogue';
import { Panier } from './components/panier/panier';

@Component({
  selector: 'app-root',
  imports: [Header, Catalogue, Panier],
  templateUrl: './app.html',
})
export class App {}
