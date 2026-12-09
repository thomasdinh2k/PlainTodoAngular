import { Component, input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { QuestionBase } from '../question-base';

@Component({
  selector: 'app-question',
  templateUrl: './dynamic-form-question.html',
  imports: [ReactiveFormsModule],
})
export class DynamicFormQuestion {
  question = input.required<QuestionBase<string>>();
  form = input.required<FormGroup>();

  get isValid() {
    const key = this.question().key;
    return this.form().get(key)?.valid ?? false
  }
}
