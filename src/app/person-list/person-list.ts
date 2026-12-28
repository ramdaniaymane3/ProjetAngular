import { Component, signal } from '@angular/core';
import { Person } from '../person/person';

@Component({
  selector: 'app-person-list',
  imports: [Person],
  templateUrl: './person-list.html',
})
export class PersonList {
  readonly persons = signal([
    { name: 'Salma', age: 22, email: 'salma@example.com' },
    { name: 'Yassine', age: 24, email: 'yassine@example.com' },
  ]);
}
