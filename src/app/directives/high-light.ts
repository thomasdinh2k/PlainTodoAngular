import { computed, Directive, signal } from '@angular/core';

// Listens for mouse hover (mouseenter / mouseleave) to toggle a yellow background color on the element.
@Directive({
  selector: '[appHighLight]',
  host: {
    '[style.color]': "'blue'",
    '[style.background-color]': "isHovered() ? 'yellow' : ''",
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)',
  },
})
export class HighLight {
  isHovered = signal<boolean>(false);
}
