import { TitleCasePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { Icon } from '../../shared/icon/icon';
import { CategoryFilter, Task } from '../../tasks/task.model';
import { sortByCreatedDesc } from '../../tasks/task-selectors';
import { TaskItem } from '../task-item/task-item';

/** The task count, the list of tasks (newest first), and the empty state. */
@Component({
  selector: 'app-task-list',
  imports: [Icon, TaskItem, TitleCasePipe],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  readonly tasks = input.required<readonly Task[]>();
  /** Only changes the empty-state title for now; the list itself is not filtered. */
  readonly category = input<CategoryFilter>('all');

  readonly toggleTask = output<string>();
  readonly deleteTask = output<string>();

  protected readonly sortedTasks = computed(() => sortByCreatedDesc(this.tasks()));
  protected readonly isEmpty = computed(() => this.tasks().length === 0);
  protected readonly countLabel = computed(() => {
    const count = this.tasks().length;
    return `${count} ${count === 1 ? 'task' : 'tasks'}`;
  });
}
