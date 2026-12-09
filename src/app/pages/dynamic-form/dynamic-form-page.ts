import { Component, inject } from '@angular/core';
import { DynamicFormComponent } from './dynamic-form/dynamic-form.component';
import { Box, Person } from './test-class';
import { QuestionBase, TextBoxQuestions } from './question-base';
import { delay, map, Observable } from 'rxjs';
import { QuestionService } from './services/question-service';
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [DynamicFormComponent, AsyncPipe],
  selector: 'app-dynamic-form-page',
  template: `
    <button (click)="reloadNew()">Reload: new array</button>
    <button (click)="reloadSame()">Reload: same array</button>
    <app-dynamic-form [questions]="questions$ | async" />
  `,
})
export class DynamicFormPage {
  private qs = inject(QuestionService);
  questions$: Observable<QuestionBase<string>[]> = this.qs.getQuestions();

  reloadNew() {
    this.questions$ = this.qs.getQuestions().pipe(
      delay(2000),
      map(([first, ...rest]) => {
        return [
          {...first, label: 'New label now!!!' },
          ...rest,
        ];
      }),
    );
  }

  reloadSame() {
    this.questions$ = this.questions$.pipe(map((p) => p));
  }

  constructor() {}
}
