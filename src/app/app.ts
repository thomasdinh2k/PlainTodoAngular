import { Component, DOCUMENT, inject } from '@angular/core';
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
  private document = inject(DOCUMENT);

  get fullUrl(): string {
    return this.document.location.href;
  }

}
