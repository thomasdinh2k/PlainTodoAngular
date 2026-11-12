import { DatePipe, TitleCasePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { Icon } from '../../shared/icon/icon';
import { Task } from '../../tasks/task.model';

/** One task row. Used as `<li app-task-item>` so the list keeps real <ul>/<li> markup. */
@Component({
  selector: 'li[app-task-item]',
  imports: [DatePipe, Icon, TitleCasePipe],
  host: {
    class: 'task',
    '[class]': "'cat-' + task().category",
    '[class.done]': 'task().isCompleted',
  },
  templateUrl: './task-item.html',
  styleUrl: './task-item.css',
})
export class TaskItem {
  readonly task = input.required<Task>();

  readonly toggle = output<void>();
  readonly delete = output<void>();

  /** For the <time datetime> attribute. */
  protected readonly createdAtIso = computed(() => new Date(this.task().createdAt).toISOString());
}
