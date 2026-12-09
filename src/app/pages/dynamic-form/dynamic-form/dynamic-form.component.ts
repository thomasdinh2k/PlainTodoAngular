import { Component, computed, inject, input } from '@angular/core';
import { DynamicFormQuestion } from '../dynamic-form-question/dynamic-form-question';
import { QuestionControlService } from '../services/question-control.service';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { QuestionBase } from '../question-base';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [DynamicFormQuestion, ReactiveFormsModule, JsonPipe],
  selector: 'app-dynamic-form',
  templateUrl: './dynamic-form.component.html',
  providers: [QuestionControlService],
})
export class DynamicFormComponent {
  private qcs = inject(QuestionControlService);

  readonly questions = input.required<QuestionBase<string>[] | null>();

  readonly form = computed<FormGroup>(() =>
    this.qcs.toFormGroup(this.questions() ?? []),
  );

  payload = '';

  onSubmit(): void {
    this.payload = this.form().value;
  }
}
