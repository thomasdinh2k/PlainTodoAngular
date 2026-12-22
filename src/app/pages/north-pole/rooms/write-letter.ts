import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-write-letter',
  template: `
    <h3>✉️ Letter to Santa</h3>
    <textarea
      #letter
      aria-label="Your letter"
      placeholder="Dear Santa, I can explain..."
      [value]="text()"
      (input)="text.set(letter.value)"
    ></textarea>
    <div class="actions">
      <button type="button" [disabled]="!hasUnsavedChanges()" (click)="save()">Save letter</button>
      <span class="muted" role="status">{{ hasUnsavedChanges() ? 'Unsaved changes' : 'Nothing to save' }}</span>
    </div>
  `,
  styleUrl: './rooms.css',
})
export class WriteLetter {
  protected readonly text = signal('');
  private readonly savedText = signal('');

  /** Public, so a guard can read it. */
  readonly hasUnsavedChanges = computed(() => this.text() !== this.savedText());

  protected save(): void {
    this.savedText.set(this.text());
  }
}
