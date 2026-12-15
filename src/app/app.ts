import { Component, inject } from '@angular/core';
import { AddTaskForm } from './components/add-task-form/add-task-form';
import { CategoryNav } from './components/category-nav/category-nav';
import { TaskList } from './components/task-list/task-list';
import { TaskStats } from './components/task-stats/task-stats';
import { TodayHeader } from './components/today-header/today-header';
import { Icon } from './shared/icon/icon';
import { NewTask } from './tasks/task.model';
import { TaskStore } from './tasks/task-store';
import { RouterOutlet } from '@angular/router';
import { PrimaryButton } from './components/primary-button/primary-button';
import { HighLight } from './directives/high-light';
import { ClickCounter } from './directives/click-counter';

@Component({
  selector: 'app-root',
  imports: [
    CategoryNav,
    Icon,
    TodayHeader,
    RouterOutlet,
    PrimaryButton,
    HighLight,
    ClickCounter,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly store = inject(TaskStore);

  protected addTask(newTask: NewTask): void {
    try {
      this.store.add(newTask);
    } catch (e) {
      console.error('Error while submitting form', e);
    }
  }
}
