import { Component } from '@angular/core';

@Component({
  selector: 'app-aside',
  styleUrl: './aside.scss',
  templateUrl: './aside.html',
  host: {
    role: 'complementary',
    'aria-label': 'Barre latérale',
  },
})
export class Aside {}
