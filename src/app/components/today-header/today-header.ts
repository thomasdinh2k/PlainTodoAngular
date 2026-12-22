import { DatePipe } from '@angular/common';
import { Component, DestroyRef, DOCUMENT, inject, output, signal } from '@angular/core';
import { Icon } from '../../shared/icon/icon';

/** Today's day and date, plus a live clock. */
@Component({
  selector: 'app-today-header',
  imports: [DatePipe, Icon],
  templateUrl: './today-header.html',
  styleUrl: './today-header.css',
})
export class TodayHeader {
  /** Fired when the clock is clicked (used to load demo data). */
  readonly clockClick = output<void>();

  private document = inject(DOCUMENT);

  get fullUrl(): string {
    return this.document.location.href;
  }

  protected readonly now = signal(new Date());

  constructor() {
    const timerId = setInterval(() => this.now.set(new Date()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(timerId));
  }
}
