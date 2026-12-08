import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { noWhitespaceValidator } from '../validator/functions';
import { userNameTakenAsyncValidator } from '../validator/aysnc-validators';
import { Spinner } from '../../shared/spinner/spinner';
import { Icon } from '../../shared/icon/icon';

@Component({
  imports: [ReactiveFormsModule, JsonPipe, Spinner, Icon],
  selector: 'app-sign-in-rf',
  templateUrl: './sign-in-rf.html',
})
export class SignInRf {
  private fb = inject(FormBuilder);

  signInForm = this.fb.group({
    username: [
      '',
      {
        validators: [Validators.required, Validators.minLength(6), noWhitespaceValidator()],
        asyncValidators: [userNameTakenAsyncValidator],
        updateOn: 'blur',
      },
    ],
    password: [
      '',
      [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(/^(?=.*[!@#$%^&*]+)[a-z0-9!@#$%^&*]{6,32}$/),
      ],
    ],
    rememberMe: false,
  });

  // signInForm = new FormGroup({
  //   username: new FormControl('Default Username'),
  //   password: new FormControl('Password'),
  //   rememberMe: new FormControl(true),
  // });

  submitForm(e: SubmitEvent) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;

    // Option 2: everything at once, keyed by each control's name
    const data = Object.fromEntries(new FormData(form));
    console.log(data); // { username: '...', password: '...' }
  }

  protected log() {
    console.log(this.signInForm);
  }
}
