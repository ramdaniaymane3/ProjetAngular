import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Catalogue } from './components/catalogue/catalogue';
import { Panier } from './components/panier/panier';
import { Publications } from './components/publications/publications';

@Component({
  selector: 'app-root',
  imports: [Header, Catalogue, Panier, Publications],
  templateUrl: './app.html',
})
export class App {}
