import { Component, inject } from '@angular/core';
import { AddTaskForm } from './components/add-task-form/add-task-form';
import { CategoryNav } from './components/category-nav/category-nav';
import { TaskList } from './components/task-list/task-list';
import { TaskStats } from './components/task-stats/task-stats';
import { TodayHeader } from './components/today-header/today-header';
import { Icon } from './shared/icon/icon';
import { NewTask } from './tasks/task.model';
import { TaskStore } from './tasks/task-store';
import { TestFormComp } from './components/form/test-form-comp/test-form-comp';
import { ActorForm } from './components/form/actor-form/actor-form';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [
    AddTaskForm,
    CategoryNav,
    Icon,
    TaskList,
    TaskStats,
    TodayHeader,
    TestFormComp,
    ActorForm,
    RouterOutlet,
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
