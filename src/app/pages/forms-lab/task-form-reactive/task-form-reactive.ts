import { Component, inject } from '@angular/core';
import { JsonPipe, TitleCasePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CATEGORIES, Category, Priority } from '../../../tasks/task.model';

@Component({
  selector: 'app-task-form-reactive',
  imports: [ReactiveFormsModule, JsonPipe, TitleCasePipe],
  templateUrl: './task-form-reactive.html',
})
export class TaskFormReactive {
  private readonly formBuilder = inject(FormBuilder);

  protected readonly categories = CATEGORIES;
  protected readonly priorities: readonly Priority[] = ['high', 'medium', 'low'];

  protected readonly taskForm = this.formBuilder.group({
    title: ['', Validators.required],
    category: ['study' as Category],
    priority: ['high' as Priority],
  });

  protected onSubmit(): void {
    console.log('[RF] submit', this.taskForm.value);
  }

  protected fillDemo(): void {
    this.taskForm.controls.title.setValue('Read the forms guide');
    this.taskForm.controls.priority.setValue('low');
  }

  protected logForm(): void {
    console.log('[RF] form value', this.taskForm.value);
    console.log('[RF] form', this.taskForm);
  }
}
