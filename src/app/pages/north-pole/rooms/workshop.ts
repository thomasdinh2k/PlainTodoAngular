import { Component } from '@angular/core';

@Component({
  selector: 'app-workshop',
  template: `
    <h3>🔨 Toy workshop</h3>
    <p class="muted">Staff only. Visitors must not see how the toys are made.</p>
    <ul class="list">
      <li class="card">🚂 Wooden train: missing one wheel and all confidence</li>
      <li class="card">🧸 Teddy bear: passed the hug test</li>
      <li class="card">🪀 Yo-yo: went down, has not come back</li>
    </ul>
  `,
  styleUrl: './rooms.css',
})
export class Workshop {}
