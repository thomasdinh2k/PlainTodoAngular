import { Component } from '@angular/core';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatButton } from '@angular/material/button';
import { FormsModule, NgForm } from '@angular/forms';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [MatFormField, MatLabel, MatCheckbox, MatButton, MatInput, FormsModule, JsonPipe],
  selector: 'app-sign-in',
  styles: `
    form h2 {
      margin-bottom: 1rem;
    }
  `,
  templateUrl: './sign-in.component.html',
})
export class SignInComponent {
  userInfo = {
    userName: 'thomasdinh',
    password: 'something',
    rememberMe: true,
  };

  onSubmit(form: NgForm) {
    console.log('submit', form.value);
  }
}
