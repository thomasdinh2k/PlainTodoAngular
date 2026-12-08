import { Component, inject } from '@angular/core';
import { CategoryNav } from './components/category-nav/category-nav';
import { TodayHeader } from './components/today-header/today-header';
import { Icon } from './shared/icon/icon';
import { NewTask } from './tasks/task.model';
import { TaskStore } from './tasks/task-store';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [CategoryNav, Icon, TodayHeader, RouterOutlet],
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
