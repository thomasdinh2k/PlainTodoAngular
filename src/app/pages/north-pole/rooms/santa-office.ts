import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

/** Parent route: the secret files open in its own router outlet. */
@Component({
  selector: 'app-santa-office',
  imports: [RouterLink, RouterOutlet],
  template: `
    <h3>🗄️ Santa’s office</h3>
    <p class="muted">Anyone may look at the desk. The files are for Santa only.</p>
    <nav class="links" aria-label="Secret files">
      <a routerLink="/north-pole/office/naughty-list">Naughty list</a>
      <a routerLink="/north-pole/office/cookie-budget">Cookie budget</a>
    </nav>
    <router-outlet />
  `,
  styleUrl: './rooms.css',
})
export class SantaOffice {}
