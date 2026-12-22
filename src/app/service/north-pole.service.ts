import { effect, Injectable, signal } from '@angular/core';

export type Badge = 'visitor' | 'elf' | 'santa';

const BADGE_KEY = 'north-pole-badge';

/** Fake login for the North Pole. Guards can inject this to decide who may enter. */
@Injectable({ providedIn: 'root' })
export class NorthPoleService {
  /** Kept in sessionStorage, so it survives a refresh or a URL typed by hand. */
  readonly badge = signal<Badge>(readBadge());
  readonly isChristmas = signal(false);

  constructor() {
    effect(() => sessionStorage.setItem(BADGE_KEY, this.badge()));
  }
}

function readBadge(): Badge {
  const saved = sessionStorage.getItem(BADGE_KEY);
  return saved === 'elf' || saved === 'santa' ? saved : 'visitor';
}
