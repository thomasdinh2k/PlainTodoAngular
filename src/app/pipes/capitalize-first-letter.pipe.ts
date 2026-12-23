import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'capitalizeFirstCharacter',
  pure: true,
})
export class CapitalizeFirstLetterPipe implements PipeTransform {
  transform(value: string | null | undefined): any {
    if (!value) return;

    return value.charAt(0).toUpperCase() + value.slice(1);
  }
}
