import { Component, computed, inject, signal } from '@angular/core';
import { NorthPoleService } from '../../../service/north-pole.service';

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
      <button type="button" [disabled]="!hasUnsavedChanges()" (click)="save()">
        {{ hasUnsavedChanges() ? 'Save letter' : 'Nothing to save' }}
      </button>
      @if (hasUnsavedChanges()) {
        <span class="muted" role="status">Unsaved changes</span>
      }
    </div>
  `,

  styleUrl: './rooms.css',
  host: { '(window:beforeunload)': 'warnBeforeUnload($event)' },
})
export class WriteLetter {
  private service = inject(NorthPoleService);
  protected readonly text = signal(this.service.letter());

  /** Public, so a guard can read it. */
  readonly hasUnsavedChanges = computed(() => this.text() !== this.service.letter());

  protected save(): void {
    this.service.saveLetter(this.text());
  }

  protected warnBeforeUnload(event: BeforeUnloadEvent): void {
    if (this.hasUnsavedChanges()) event.preventDefault();
  }
}
