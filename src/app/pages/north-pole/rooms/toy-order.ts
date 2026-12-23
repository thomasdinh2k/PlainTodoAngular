import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import {
  ReactiveFormsModule,
  FormControl,
  FormGroup,
  Validators,
  FormBuilder,
} from '@angular/forms';
import { CapitalizeFirstLetterPipe } from '../../../pipes/capitalize-first-letter.pipe';

export const deliveryOptions = ['chimney', 'door'] as const;
type Delivery = (typeof deliveryOptions)[number];

export const toysOptions = [
  'Wooden train',
  'Teddy bear',
  'Yo-yo',
  '1 sock',
  'Named cloud',
  'Washing machine',
] as const;
type Toy = (typeof toysOptions)[number];

interface OrderData {
  orderNumber: string;
  childName: string;
  toy: Toy;
  quantity: number;
  delivery: Delivery;
}

/** Starter for the typed forms tasks. It compiles, but it has bugs that types can find. */
@Component({
  selector: 'app-toy-order',
  imports: [ReactiveFormsModule, JsonPipe, CapitalizeFirstLetterPipe],
  templateUrl: './toy-order.html',
  styleUrls: ['./rooms.css', './toy-order.css'],
})
export class ToyOrder {
  private fb = inject(FormBuilder);

  protected readonly form = this.fb.nonNullable.group({
    orderNumber: [{ value: 'NP-001', disabled: true }],
    childName: 'Kevin De Bruyne',
    toy: this.fb.nonNullable.control<Toy>('Wooden train'),
    quantity: [1, [Validators.min(1), Validators.max(100)]],
    // delivery: [[], [Validators.required]],
    delivery: this.fb.control<Delivery | null>(null, Validators.required),
  });

  protected readonly lastOrder = signal<OrderData | null>(null);

  protected summary(): string {
    const order = this.form.value;
    return `${order.delivery ? `[Deliver at ${order.delivery}]`: ''} ${order.quantity} × ${order.toy} for ${order.childName}`;
  }

  protected addOne(): void {
    const quantity: FormControl<number> = this.form.controls['quantity'];
    quantity.setValue(quantity.value + 1);
  }

  protected reset(): void {
    this.form.reset();
  }

  protected send(): void {
    const { delivery, ...rest } = this.form.getRawValue();

    if (!delivery) return;

    this.lastOrder.set({ ...rest, delivery });
  }

  protected readonly deliveryOptions = deliveryOptions;
  protected readonly toysOptions = toysOptions;
}
