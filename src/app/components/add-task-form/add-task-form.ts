import { TitleCasePipe } from '@angular/common';
import { afterNextRender, Component, ElementRef, output, signal, viewChild } from '@angular/core';
import { form, FormField, maxLength, required, validate } from '@angular/forms/signals';
import { Icon } from '../../shared/icon/icon';
import { CATEGORIES, NewTask, Priority } from '../../tasks/task.model';

const INITIAL_VALUE: NewTask = { title: '', category: 'work', priority: 'medium' };

/** Shown in this order in the priority select. */
const PRIORITY_OPTIONS: readonly Priority[] = ['high', 'medium', 'low'];

export const TITLE_MAX_LENGTH = 200;

/** Only auto-focus on devices with a precise pointer (not on touch screens). */
function canAutoFocus(): boolean {
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
}

@Component({
  selector: 'app-add-task-form',
  imports: [FormField, Icon, TitleCasePipe],
  templateUrl: './add-task-form.html',
  styleUrl: './add-task-form.css',
})
export class AddTaskForm {
  readonly addTask = output<NewTask>();

  protected readonly categories = CATEGORIES;
  protected readonly priorities = PRIORITY_OPTIONS;

  private readonly model = signal<NewTask>({ ...INITIAL_VALUE });
  protected readonly taskForm = form(this.model, (task) => {
    required(task.title);
    maxLength(task.title, TITLE_MAX_LENGTH);
    validate(task.title, ({ value }) =>
      value().trim() === '' ? { kind: 'blank', message: "Task title can't be empty" } : undefined,
    );
  });

  private readonly titleInput = viewChild.required<ElementRef<HTMLInputElement>>('titleInput');
  private readonly autoFocus = canAutoFocus();

  constructor() {
    afterNextRender(() => {
      if (this.autoFocus) this.titleInput().nativeElement.focus();
    });
  }

  protected onSubmit(event: SubmitEvent): void {
    event.preventDefault();
    if (this.taskForm().invalid()) return;

    this.addTask.emit(this.model());
    this.taskForm().reset({ ...INITIAL_VALUE });

    // Refocus on the input after reset (non-touch only)
    const input = this.titleInput().nativeElement;
    if (this.autoFocus) input.focus();
    else input.blur();
  }
}
