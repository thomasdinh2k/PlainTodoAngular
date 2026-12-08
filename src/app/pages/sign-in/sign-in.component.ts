import { Component } from '@angular/core';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatButton } from '@angular/material/button';
import { FormsModule, NgForm } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { NoWhitespaceValidatorDirective } from '../validator/functions';
import { UserNameTakenAsyncDirective } from '../validator/aysnc-validators';
import { Spinner } from '../../shared/spinner/spinner';

@Component({
  imports: [
    MatFormField,
    MatLabel,
    MatCheckbox,
    MatButton,
    MatInput,
    FormsModule,
    JsonPipe,
    NoWhitespaceValidatorDirective,
    UserNameTakenAsyncDirective,
    Spinner,
  ],
  selector: 'app-sign-in',
  styles: `
    form h2 {
      margin-bottom: 1rem;
    }

    .error {
      color: darkred;
      padding: 0.5rem;
    }
  `,
  templateUrl: './sign-in.component.html',
})
export class SignInComponent {
  userInfo = {
    userName: '',
    password: '',
    rememberMe: false,
  };

  onSubmit(form: NgForm) {
    console.log('submit', form.value);
  }

  logForm(form: any, str?: string): void {
    console.log(str, form);
  }
}
