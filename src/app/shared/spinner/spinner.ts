import { Component, computed, input } from '@angular/core';

/** Preset sizes, in CSS px. `sm` fits inside a 36px form control. */
const SIZES = { xs: 12, sm: 16, md: 20, lg: 32 } as const;

export type SpinnerSize = keyof typeof SIZES;

/**
 * Animated loading ring, e.g. for a form control's async "validating" (`pending`) state.
 *
 * It draws in `currentColor` (defaults to `--color-primary`), so set the CSS `color`
 * on <app-spinner> or its parent to recolour it.
 *
 * Usage:
 *   @if (email.pending) {
 *     <app-spinner size="sm" label="Checking email" />
 *   }
 *
 * Pass `label=""` when the spinner is purely decorative (something nearby already
 * announces the state, e.g. `aria-busy` on the input); it is then hidden from screen readers.
 */
@Component({
  selector: 'app-spinner',
  host: {
    '[attr.role]': 'label() ? "status" : null',
    '[attr.aria-hidden]': 'label() ? null : "true"',
    '[style.--spinner-size.px]': 'px()',
  },
  template: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle class="track" cx="12" cy="12" r="9.5" />
      <circle class="arc" cx="12" cy="12" r="9.5" pathLength="100" />
    </svg>
    @if (label()) {
      <span class="visually-hidden">{{ label() }}</span>
    }
  `,
  styles: `
    :host {
      display: inline-block;
      flex-shrink: 0;
      inline-size: var(--spinner-size);
      block-size: var(--spinner-size);
      color: var(--color-primary, currentColor);
      vertical-align: middle;
      line-height: 0;
    }

    svg {
      inline-size: 100%;
      block-size: 100%;
      overflow: visible;
      animation: spinner-rotate 1.4s linear infinite;
    }

    circle {
      stroke: currentColor;
      stroke-width: 3;
    }

    .track {
      opacity: 0.18;
    }

    .arc {
      stroke-linecap: round;
      stroke-dasharray: 25 100;
      transform-origin: center;
      animation: spinner-dash 1.4s ease-in-out infinite;
    }

    @keyframes spinner-rotate {
      to {
        transform: rotate(360deg);
      }
    }

    /* The arc grows, then its tail catches up, while the ring turns. */
    @keyframes spinner-dash {
      0% {
        stroke-dasharray: 2 100;
        stroke-dashoffset: 0;
      }
      50% {
        stroke-dasharray: 60 100;
        stroke-dashoffset: -15;
      }
      100% {
        stroke-dasharray: 2 100;
        stroke-dashoffset: -98;
      }
    }

    /* Keep a slow, steady turn so the "busy" signal survives, but drop the stretching. */
    @media (prefers-reduced-motion: reduce) {
      svg {
        animation-duration: 2.4s;
      }

      .arc {
        animation: none;
        stroke-dasharray: 30 100;
      }
    }

    .visually-hidden {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      margin: -1px;
      padding: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
      border: 0;
    }
  `,
})
export class Spinner {
  /** A preset name or a size in px. */
  readonly size = input<SpinnerSize | number>('md');

  /** Text read by screen readers. Empty string makes the spinner decorative. */
  readonly label = input('Loading');

  protected readonly px = computed(() => {
    const size = this.size();
    return typeof size === 'number' ? size : SIZES[size];
  });
}
