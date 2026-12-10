import { Component, signal } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { Priority } from '../../tasks/task.model';

let nextPickerId = 0;

/** Three buttons to pick a priority. Not connected to any form yet. */
@Component({
  selector: 'app-priority-picker',
  imports: [TitleCasePipe],
  template: `
    <div class="priority-picker" role="radiogroup" aria-label="Priority">
      @for (priority of priorities; track priority) {
        <button
          type="button"
          role="radio"
          [attr.aria-checked]="priority === value()"
          [class.is-selected]="priority === value()"
          [disabled]="isDisabled()"
          (click)="select(priority)"
        >
          {{ priority | titlecase }}
        </button>
      }
    </div>
  `,
  styles: `
    .priority-picker {
      display: flex;
      gap: var(--space-1-5);
    }

    button {
      flex: 1;
      height: 36px;
      border: var(--border-thin) solid var(--color-border-input);
      border-radius: var(--border-radius-md);
      background: var(--color-bg-surface);
      color: var(--color-primary);
      font-weight: 500;
    }

    button.is-selected {
      background: var(--color-primary);
      color: var(--color-on-primary);
    }

    button:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
  `,
})
export class PriorityPicker {
  readonly instanceId = ++nextPickerId;

  protected readonly priorities: readonly Priority[] = ['high', 'medium', 'low'];
  protected readonly value = signal<Priority>('high');
  protected readonly isDisabled = signal(false);

  constructor() {
    console.log(`[PriorityPicker] created #${this.instanceId}`);
  }

  protected select(priority: Priority): void {
    this.value.set(priority);
  }
}
