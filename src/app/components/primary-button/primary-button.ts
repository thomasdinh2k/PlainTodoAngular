import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'button[app-primary-button]',
  standalone: true,
  styles: `
    :host {
      background-color: #2563eb;
      color: white;
      padding: 8px 16px;
      border-radius: 6px;
      border: 2px solid darkorange;
      cursor: not-allowed;
    }
  `,
  template: `
    <span class="icon">🚀</span>
    <ng-content></ng-content>
  `,
})
export class PrimaryButton {}
