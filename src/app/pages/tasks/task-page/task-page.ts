import { Component, inject } from '@angular/core';
import { TaskStore } from '../../../tasks/task-store';
import { AddTaskForm } from '../../../components/add-task-form/add-task-form';
import { TaskStats } from '../../../components/task-stats/task-stats';
import { TaskList } from '../../../components/task-list/task-list';
import { TaskStorage } from '../../../tasks/task-storage';

@Component({
  imports: [AddTaskForm, TaskStats, TaskList],
  providers: [TaskStorage, TaskStore],
  styles: ``,
  template: `
    <div class="task-card">
      <header class="task-card-header">
        <h2>Task Page</h2>
        <p class="sub-text">Dependency Injection Practice</p>
      </header>
      <app-add-task-form (addTask)="taskStore.add($event)" />
      <app-task-stats [stat]="taskStore.stat()" />
      <app-task-list
        [tasks]="taskStore.tasks()"
        (deleteTask)="taskStore.delete($event)"
        (toggleTask)="taskStore.toggle($event)"
      />
    </div>
  `,
})
export class TaskPage {
  protected taskStore = inject(TaskStore);
}
