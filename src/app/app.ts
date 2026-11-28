import { Component } from '@angular/core';
import { Aside } from './components/aside/aside';
import { Catalogue } from './components/catalogue/catalogue';
import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';

@Component({
  imports: [Header, Aside, Catalogue, Footer],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
