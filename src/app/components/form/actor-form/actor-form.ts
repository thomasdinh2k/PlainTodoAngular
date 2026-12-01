import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';

export class Actor {
  constructor(
    public id: number,
    public name: string,
    public skill: string,
    public employment: boolean,
    public studio?: string,
  ) {}
}

@Component({
  imports: [FormsModule, JsonPipe],
  selector: 'app-actor-form',
  styles: `

  `,
  templateUrl: './actor-form.html',
})
export class ActorForm {
  skills = ['Method Acting', 'Singing', 'Dancing', 'Sword Fighting'];
  model = new Actor(18, 'Samanta Hathaway', this.skills[3], true, 'CW Productions');
  isSubmitted = false;

  constructor(  ) {

  }

  onReset(): void {
    this.model = new Actor(42, '', '', false);
  }

  onSubmit() {
    this.isSubmitted = true;
  }
}
