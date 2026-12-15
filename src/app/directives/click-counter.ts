import { Directive, ElementRef, inject, signal } from '@angular/core';

// Listens for a click event and logs how many times that specific element has been clicked to the browser console.
@Directive({
  selector: '[appClickCounter]',
  host: {
    '[style.color]': "'red'",
    '(click)': 'clickEvent()',
    '[style.cursor]': "'pointer'",
  },
})
export class ClickCounter {
  readonly clickCount = signal(0);
  private el = inject(ElementRef);

  clickEvent(): void {
    const { nativeElement } = this.el;

    const { localName, innerText } = nativeElement;

    const name = `// [${localName}]: ${innerText} //`;

    this.clickCount.update((currentVal) => ++currentVal);
    console.log(`This element ${name} has been clicked ${this.clickCount()} times!`);
  }
}
