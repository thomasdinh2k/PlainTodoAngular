import { Component, DestroyRef, inject, signal } from '@angular/core';
import {
  AbstractControl,
  AsyncValidatorFn,
  FormBuilder,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { noWhitespaceValidator } from '../validator/functions';
import { userNameTakenAsyncValidator } from '../validator/aysnc-validators';
import { Spinner } from '../../shared/spinner/spinner';
import { Icon } from '../../shared/icon/icon';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { startWith } from 'rxjs';
import { FormShowErrorsDirective } from '../../shared/form-show-errors.directive';

@Component({
  imports: [ReactiveFormsModule, JsonPipe, Spinner, Icon, FormShowErrorsDirective],
  selector: 'app-sign-in-rf',
  templateUrl: './sign-in-rf.html',
})
export class SignInRf {
  private fb = inject(FormBuilder);

  isShow: boolean = false;
  private noSpaceValidator: ValidatorFn = noWhitespaceValidator();
  private userNameTakenAsyncValidator: AsyncValidatorFn = userNameTakenAsyncValidator;
  private minLengthValidator: ValidatorFn = Validators.minLength(6);
  userValidator: {
    validators: ValidatorFn[];
    asyncValidators: AsyncValidatorFn[];
  } = {
    validators: [Validators.required, this.minLengthValidator, this.noSpaceValidator],
    asyncValidators: [this.userNameTakenAsyncValidator],
  };

  signInForm = this.fb.group({
    username: [
      '',
      {
        updateOn: 'blur',
      },
    ],
    signInEmail: [false],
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

  get isSignInWithEmail(): boolean {
    return this.signInForm.get('signInEmail')?.value ?? false;
  }

  get usernameValidationDebug() {
    return this.debugUsernameControlValidation(this.signInForm.get('username'));
  }

  debugUsernameControlValidation(control: AbstractControl | null) {
    if (!control) return;

    return {
      hasRequired: control.hasValidator(Validators.required),
      hasMinLength: control.hasValidator(this.minLengthValidator),
      hasNoWhitespace: control.hasValidator(this.noSpaceValidator),
      hasEmail: control.hasValidator(Validators.email),
      hasAsyncNameTaken: control.hasAsyncValidator(this.userNameTakenAsyncValidator),
    };
  }

  private destroyRef = inject(DestroyRef);

  ngOnInit() {
    this.signInForm
      .get('signInEmail')
      ?.valueChanges.pipe(
        startWith(this.signInForm.get('signInEmail')?.value ?? false),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((isUseEmail) => {
        const usernameField = this.signInForm.get('username');

        if (!usernameField) {
          return;
        }

        if (isUseEmail) {
          usernameField.setValidators([Validators.required, Validators.email]);
          usernameField.clearAsyncValidators();
        } else {
          usernameField.setValidators([...this.userValidator.validators]);
          usernameField.setAsyncValidators([...this.userValidator.asyncValidators]);
        }

        usernameField.updateValueAndValidity();
      });
  }

  // signInForm = new FormGroup({
  //   username: new FormControl('Default Username'),
  //   password: new FormControl('Password'),
  //   rememberMe: new FormControl(true),
  // });

  submitForm(e: SubmitEvent) {
    console.log(this.signInForm.value); // { username: '...', password: '...' }
  }

  protected log() {
    console.log(this.signInForm);
  }
}
