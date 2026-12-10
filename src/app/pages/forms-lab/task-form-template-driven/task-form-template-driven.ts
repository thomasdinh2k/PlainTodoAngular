import { Component, viewChild } from '@angular/core';
import { JsonPipe, TitleCasePipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { CATEGORIES, NewTask, Priority } from '../../../tasks/task.model';

@Component({
  selector: 'app-task-form-template-driven',
  imports: [FormsModule, JsonPipe, TitleCasePipe],
  templateUrl: './task-form-template-driven.html',
})
export class TaskFormTemplateDriven {
  protected readonly categories = CATEGORIES;
  protected readonly priorities: readonly Priority[] = ['high', 'medium', 'low'];

  protected task: NewTask = { title: '', category: 'study', priority: 'high' };

  private readonly taskForm = viewChild.required(NgForm);

  protected onSubmit(): void {
    console.log('[TD] submit', this.taskForm().value);
  }

  protected fillDemo(): void {
    this.task.title = 'Read the forms guide';
    this.task.priority = 'low';
  }

  protected logForm(): void {
    console.log('[TD] form value', this.taskForm().value);
    console.log('[TD] form', this.taskForm());
  }
}
