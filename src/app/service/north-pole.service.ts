import { effect, Injectable, signal } from '@angular/core';

export type Badge = 'visitor' | 'elf' | 'santa';

const BADGE_KEY = 'north-pole-badge';
const LETTER_KEY = 'north-pole-letter';

function readBadge(): Badge {
  const saved = sessionStorage.getItem(BADGE_KEY);
  return saved === 'elf' || saved === 'santa' ? saved : 'visitor';
}

function readLetter(): string | null {
  return sessionStorage.getItem(LETTER_KEY);
}

@Injectable({ providedIn: 'root' })
export class NorthPoleService {
  readonly badge = signal<Badge>(readBadge());
  readonly isChristmas = signal(false);

  readonly letter = signal<string | null>(readLetter());

  constructor() {
    effect(() => {
      sessionStorage.setItem(BADGE_KEY, this.badge());
      sessionStorage.setItem(LETTER_KEY, this.letter() ?? '');
    });
  }

  saveLetter(text: string | null): void {
    this.letter.set(text);
  }
}
