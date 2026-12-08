import {
  AbstractControl,
  AsyncValidator,
  NG_ASYNC_VALIDATORS,
  ValidationErrors,
} from '@angular/forms';
import { delay, map, Observable, of, timer } from 'rxjs';
import { tick } from '@angular/core/testing';
import { Directive } from '@angular/core';

const takenNames = ['admin', 'thomas', 'dinh', 'thomasdinh'];

export const userNameTakenValidator = (control: AbstractControl): ValidationErrors | null => {
  const msg = `Username [${control.value}] is already taken!`
  return takenNames.includes(control.value) ? { taken: msg } : null
}

export function userNameTakenAsyncValidator(
  control: AbstractControl,
): Observable<ValidationErrors | null> {
  console.log('Checking validity by dispatching event!');
  const msg = `Username [${control.value}] is already taken!`;
  let result = takenNames.includes(control.value) ? { taken: msg } : null;

  return of(result).pipe(delay(2000));
}

@Directive({
  selector: '[appUsernameTakenAsyncValidator]',
  providers: [{
    provide: NG_ASYNC_VALIDATORS,
    useExisting: UserNameTakenAsyncDirective,
    multi: true,
  }],
})
export class UserNameTakenAsyncDirective implements AsyncValidator {
  validate(
    control: AbstractControl<any>,
  ): Promise<ValidationErrors | null> | Observable<ValidationErrors | null> {
    return userNameTakenAsyncValidator(control)
  }
}
