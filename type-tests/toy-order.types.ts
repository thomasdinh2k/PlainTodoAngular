/**
 * Type checks for the typed forms tasks. Run: npm run test:types
 *
 * Nothing here runs: the compiler is the test. No output means that you are done.
 * "Unused '@ts-expect-error' directive" means that the next line compiles, but it should not.
 *
 * This file is outside src, so your unfinished tasks do not break "ng serve".
 */
import { FormControl } from '@angular/forms';
import { ToyOrder } from '../src/app/pages/north-pole/rooms/toy-order';

/** True only when A and B are exactly the same type. "any" is equal only to "any". */
type Same<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

function check<_Result extends true>(): void {}

/** A subclass can read the protected form. */
export class TypeTests extends ToyOrder {
  task2_noNulls(): void {
    const { childName, toy, quantity } = this.form.controls;
    check<Same<typeof childName.value, string>>();
    check<Same<Extract<typeof toy.value, null>, never>>(); // string, or a stricter union
    check<Same<typeof quantity.value, number>>();
  }

  task3_delivery(): void {
    const { delivery } = this.form.controls;
    check<Same<typeof delivery.value, 'chimney' | 'door' | null>>();
    delivery.setValue('chimney');
    // @ts-expect-error Santa does not use the window
    delivery.setValue('window');
  }

  task4_completeOrder(): void {
    const order = this.lastOrder();
    if (order === null) return;
    check<Same<typeof order.orderNumber, string>>();
    check<Same<typeof order.quantity, number>>();
  }

  task5_wishes(): void {
    const { wishes } = this.form.controls;
    wishes.push(new FormControl('Snow', { nonNullable: true }));
    // @ts-expect-error a wish is a text, not a number
    wishes.push(new FormControl(1, { nonNullable: true }));
  }

  task6_giftMessage(): void {
    this.form.removeControl('giftMessage');
    // @ts-expect-error only an optional control can be removed
    this.form.removeControl('childName');
    // @ts-expect-error the control can be missing, so its value needs a check first
    this.form.controls.giftMessage.value;
  }

  task7_carrots(): void {
    const { carrots } = this.form.controls;
    carrots.addControl('Rudolph', new FormControl(1, { nonNullable: true }));
    // @ts-expect-error carrots are counted with numbers
    carrots.addControl('Dasher', new FormControl('many', { nonNullable: true }));
  }
}
