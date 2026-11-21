import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-my-component',
  styleUrl: './my-component.scss',
  templateUrl: './my-component.html',
})
export class MyComponent {
  title: string = 'taskflow';
  tasks = [
    { id: 1, title: 'lire le cours angular'},
    { id: 2, title: 'installer le cli'},
    { id: 3, title: 'creer taskflow'}
  ];
  viderListe(): void {
    this.tasks = [];
  }
}
