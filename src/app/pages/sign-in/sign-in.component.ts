import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { NoWhitespaceValidatorDirective } from '../validator/functions';
import { UserNameTakenAsyncDirective } from '../validator/aysnc-validators';
import { Spinner } from '../../shared/spinner/spinner';
import { Icon } from '../../shared/icon/icon';

@Component({
  imports: [
    FormsModule,
    JsonPipe,
    NoWhitespaceValidatorDirective,
    UserNameTakenAsyncDirective,
    Spinner,
    Icon,
  ],
  selector: 'app-sign-in',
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
