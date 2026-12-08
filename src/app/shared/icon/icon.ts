import { Component, computed, input } from '@angular/core';

// Tabler Icons (https://tabler.io/icons) — MIT license.
// Every icon draws in `currentColor`, so set the CSS `color` on <app-icon>
// or on its parent to change its colour. Size it by setting width/height on <app-icon>.

export type IconName =
  'checklist' | 'clock' | 'clipboard' | 'plus' | 'trash' | 'circle' | 'circleCheck' | 'alertCircle';

/** Icons drawn with a fill instead of a stroke. */
const FILLED_ICONS: ReadonlySet<IconName> = new Set<IconName>(['circleCheck']);

@Component({
  selector: 'app-icon',
  host: { 'aria-hidden': 'true' },
  template: `
    <svg
      viewBox="0 0 24 24"
      [attr.fill]="filled() ? 'currentColor' : 'none'"
      [attr.stroke]="filled() ? null : 'currentColor'"
      [attr.stroke-width]="filled() ? null : 2"
      [attr.stroke-linecap]="filled() ? null : 'round'"
      [attr.stroke-linejoin]="filled() ? null : 'round'"
    >
      @switch (name()) {
        <!-- checklist (logo) -->
        @case ('checklist') {
          <svg:path d="M9.615 20h-2.615a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8" />
          <svg:path d="M14 19l2 2l4 -4" />
          <svg:path d="M9 8h4" />
          <svg:path d="M9 12h2" />
        }
        @case ('clock') {
          <svg:path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
          <svg:path d="M12 7v5l3 3" />
        }
        <!-- clipboard-check (empty state) -->
        @case ('clipboard') {
          <svg:path
            d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"
          />
          <svg:path
            d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"
          />
          <svg:path d="M9 14l2 2l4 -4" />
        }
        @case ('plus') {
          <svg:path d="M12 5l0 14" />
          <svg:path d="M5 12l14 0" />
        }
        @case ('trash') {
          <svg:path d="M4 7l16 0" />
          <svg:path d="M10 11l0 6" />
          <svg:path d="M14 11l0 6" />
          <svg:path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
          <svg:path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
        }
        <!-- circle (task not done) -->
        @case ('circle') {
          <svg:path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
        }
        <!-- alert-circle (invalid form field) -->
        @case ('alertCircle') {
          <svg:path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
          <svg:path d="M12 8v4" />
          <svg:path d="M12 16h.01" />
        }
        <!-- circle-check-filled (done task). The tick is a hole cut out of
             the circle, so whatever is behind the icon shows through it. -->
        @case ('circleCheck') {
          <svg:path
            d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-1.293 5.953a1 1 0 0 0 -1.32 -.083l-.094 .083l-3.293 3.292l-1.293 -1.292l-.094 -.083a1 1 0 0 0 -1.403 1.403l.083 .094l2 2l.094 .083a1 1 0 0 0 1.226 0l.094 -.083l4 -4l.083 -.094a1 1 0 0 0 -.083 -1.32z"
          />
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: block;
      flex-shrink: 0;
      width: 1.25rem;
      height: 1.25rem;
    }

    svg {
      width: 100%;
      height: 100%;
    }

    @media (prefers-reduced-motion: no-preference) {
      :host {
        transition:
          color 0.15s,
          transform 0.1s;
      }
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  protected readonly filled = computed(() => FILLED_ICONS.has(this.name()));
}
