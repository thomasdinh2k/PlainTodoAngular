import {
  AbstractControl,
  NG_VALIDATORS,
  ValidationErrors,
  Validator,
  ValidatorFn,
} from '@angular/forms';
import { Directive } from '@angular/core';

@Directive({
  selector: '[appNoWhitespaceValidator]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: NoWhitespaceValidatorDirective,
      multi: true,
    },
  ],
})
export class NoWhitespaceValidatorDirective implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    return noWhitespaceValidator()(control);
  }
}

export function noWhitespaceValidator(): ValidatorFn {
  const hasWhitespace = (str: string | null): boolean => {
    return !!str && str.includes(' ');
  };

  return (control: AbstractControl) => {
    const currentVal = control.value;

    return hasWhitespace(currentVal)
      ? { hasWhitespace: `The current input value: [${currentVal}] has a blank whitespace` }
      : null;
  };
}
