import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  imports: [FormsModule],
  templateUrl: './user-form.html',
})
export class UserForm {
  // Email : géré avec un signal
  email = signal('');

  // Nom : géré avec ngModel
  nom = '';

  onSubmit() {
    console.log({ email: this.email(), nom: this.nom });
  }
}
