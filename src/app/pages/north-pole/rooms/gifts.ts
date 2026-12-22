import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-open-gift',
  template: `
    <p class="big" aria-hidden="true">🧦</p>
    <h3 class="center">It is one sock!</h3>
    <p class="muted center">
      Merry Christmas. The other one is on the <a routerLink="/socks">Sock Exchange</a>.
    </p>
  `,
  styleUrl: './rooms.css',
  imports: [RouterLink],
})
export class OpenGift {}

@Component({
  selector: 'app-wrapped-gift',
  template: `
    <p class="big" aria-hidden="true">🎁</p>
    <h3 class="center">Do not open until Christmas</h3>
    <p class="muted center">Stop shaking the box.</p>
  `,
  styleUrl: './rooms.css',
})
export class WrappedGift {}
