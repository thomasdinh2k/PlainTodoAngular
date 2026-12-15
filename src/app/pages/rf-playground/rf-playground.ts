import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

/**
 * Minimal playground to answer:
 * "Are [formGroup] / formControlName mandatory for reactive forms?"
 *
 * Case A: [formGroup] + formControlName   -> the normal way
 * Case B: [formControl] only (no group)    -> works, no parent needed
 * Case C: formControlName WITHOUT [formGroup] -> throws (toggle to see it)
 * Case D: [formGroup] but plain inputs (no formControlName) -> no binding at all
 */
@Component({
  selector: 'app-rf-playground',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './rf-playground.html',
})
export class RfPlayground {
  // A + D
  protected readonly form = new FormGroup({
    name: new FormControl(''),
  });

  // B
  protected readonly lonely = new FormControl('very lonely');

  // C
  protected readonly showBroken = signal(false);

  broken = new FormGroup({
    name: new FormControl('I am broken!')
                         });
}
