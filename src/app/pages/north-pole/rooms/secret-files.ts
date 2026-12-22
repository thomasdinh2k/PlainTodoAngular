import { Component } from '@angular/core';

@Component({
  selector: 'app-naughty-list',
  template: `
    <div class="card">
      <h4>📜 Naughty list</h4>
      <ul>
        <li>Kevin the cloud: rained on a wedding</li>
        <li>Static Steve: stole a towel</li>
        <li>You: opened this file</li>
      </ul>
    </div>
  `,
  styleUrl: './rooms.css',
})
export class NaughtyList {}

@Component({
  selector: 'app-cookie-budget',
  template: `
    <div class="card">
      <h4>🍪 Cookie budget</h4>
      <ul>
        <li>Planned: 200 cookies</li>
        <li>Eaten: 14,000 cookies</li>
        <li>Official reason: "quality control"</li>
      </ul>
    </div>
  `,
  styleUrl: './rooms.css',
})
export class CookieBudget {}
