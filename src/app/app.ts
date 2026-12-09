import { Component } from '@angular/core';
import { CategoryNav } from './components/category-nav/category-nav';
import { TodayHeader } from './components/today-header/today-header';
import { Icon } from './shared/icon/icon';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [CategoryNav, Icon, TodayHeader, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
