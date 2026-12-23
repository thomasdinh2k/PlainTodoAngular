import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../../app.routes';
import { ToyOrder } from './toy-order';

/**
 * Checks for the typed forms tasks. They fail until you finish each task.
 * One task:  npx ng test --watch=false --filter "Task 3:"
 * Types:     npm run test:types
 */

type Received = Record<string, unknown>;

/** Finds and uses elements the way a user does: by label and button text. */
class Page {
  constructor(
    readonly el: HTMLElement,
    private readonly fixture: ComponentFixture<unknown>,
  ) {}

  button(text: RegExp, root: ParentNode = this.el): HTMLButtonElement {
    const found = this.buttons(text, root)[0];
    if (!found) throw new Error(`No button with the text ${text}`);
    return found;
  }

  buttons(text: RegExp, root: ParentNode = this.el): HTMLButtonElement[] {
    return [...root.querySelectorAll('button')].filter((b) => text.test(b.textContent!.trim()));
  }

  findField(label: RegExp): HTMLInputElement | null {
    const found = [...this.el.querySelectorAll('label')].find((l) =>
      label.test(l.textContent!.trim()),
    );
    return (found?.control as HTMLInputElement | null | undefined) ?? null;
  }

  field(label: RegExp): HTMLInputElement {
    const found = this.findField(label);
    if (!found) throw new Error(`No field with the label ${label}`);
    return found;
  }

  section(testId: string): HTMLElement {
    const found = this.el.querySelector<HTMLElement>(`[data-testid="${testId}"]`);
    if (!found) throw new Error(`No element with data-testid="${testId}"`);
    return found;
  }

  async click(target: HTMLElement): Promise<void> {
    target.click();
    await this.fixture.whenStable();
  }

  async type(target: HTMLInputElement, value: string): Promise<void> {
    target.value = value;
    target.dispatchEvent(new Event('input', { bubbles: true }));
    target.dispatchEvent(new Event('change', { bubbles: true }));
    await this.fixture.whenStable();
  }

  summary(): string {
    return this.el.querySelector('strong')!.textContent!;
  }

  /** Sends the order and returns what "The elves received" shows. */
  async send(): Promise<Received> {
    // Delivery is required from task 3 on
    const chimney = this.findField(/chimney/i);
    if (chimney && !chimney.checked) await this.click(chimney);

    await this.click(this.button(/^send/i));
    const received = this.el.querySelector('pre');
    if (!received) throw new Error('The order was not sent');
    return JSON.parse(received.textContent!);
  }
}

async function render(): Promise<Page> {
  const fixture = TestBed.createComponent(ToyOrder);
  await fixture.whenStable();
  return new Page(fixture.nativeElement, fixture);
}

describe('Toy order', () => {
  beforeEach(() => sessionStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  describe('Task 1: let the compiler find the bugs', () => {
    it('shows the quantity in the summary', async () => {
      const page = await render();
      expect(page.summary()).toBe('1 × Wooden train for Kevin De Bruyne');
    });

    it('adds one to the quantity', async () => {
      const page = await render();
      await page.click(page.button(/add one more/i));
      expect(page.summary()).toContain('2 ×');
      expect((await page.send())['quantity']).toBe(2);
    });
  });

  describe('Task 2: reset without nulls', () => {
    it('goes back to the initial values', async () => {
      const page = await render();
      await page.type(page.field(/^child/i), 'Steve');
      await page.type(page.field(/^toy/i), 'Yo-yo');
      await page.type(page.field(/^quantity/i), '5');
      await page.click(page.button(/^reset/i));

      expect(page.field(/^child/i).value).toBe('Kevin De Bruyne');
      expect(page.field(/^toy/i).value).toBe('Wooden train');
      expect(page.field(/^quantity/i).value).toBe('1');
    });
  });

  describe('Task 3: choose how to deliver', () => {
    it('starts with nothing selected, and requires a choice', async () => {
      const page = await render();
      expect(page.field(/chimney/i).type).toBe('radio');
      expect(page.field(/chimney/i).checked).toBe(false);
      expect(page.field(/door/i).checked).toBe(false);
      expect(page.button(/^send/i).disabled).toBe(true);

      await page.click(page.field(/door/i));
      expect(page.button(/^send/i).disabled).toBe(false);
      expect((await page.send())['delivery']).toBeDefined();
    });

    it('sends the chosen delivery', async () => {
      const page = await render();
      await page.click(page.field(/chimney/i));
      expect((await page.send())['delivery']).toBe('chimney');
    });

    it('clears the choice on reset', async () => {
      const page = await render();
      await page.click(page.field(/door/i));
      await page.click(page.button(/^reset/i));
      expect(page.field(/door/i).checked).toBe(false);
      expect(page.button(/^send/i).disabled).toBe(true);
    });
  });

  describe('Task 4: find the missing order number', () => {
    it('sends the order number, and the field stays disabled', async () => {
      const page = await render();
      expect(await page.send()).toMatchObject({
        orderNumber: 'NP-001',
        childName: 'Kevin De Bruyne',
        toy: 'Wooden train',
        quantity: 1,
      });
      expect(page.field(/^order number/i).disabled).toBe(true);
    });
  });

  describe('Task 5: add extra wishes', () => {
    const inputs = (page: Page) => [...page.section('wishes').querySelectorAll('input')];

    it('starts with no wishes', async () => {
      const page = await render();
      expect(inputs(page)).toHaveLength(0);
      expect((await page.send())['wishes']).toEqual([]);
    });

    it('keeps the text of the other wishes when one is removed', async () => {
      const page = await render();
      for (const [index, wish] of ['Snow', 'Socks', 'Sleep'].entries()) {
        await page.click(page.button(/^add wish/i));
        await page.type(inputs(page)[index], wish);
      }
      await page.click(page.buttons(/^remove/i, page.section('wishes'))[1]);

      expect(inputs(page).map((input) => input.value)).toEqual(['Snow', 'Sleep']);
      expect((await page.send())['wishes']).toEqual(['Snow', 'Sleep']);
    });
  });

  describe('Task 6: add a gift message only when needed', () => {
    it('has no giftMessage when the checkbox is off', async () => {
      const page = await render();
      expect(page.field(/add a gift message/i).checked).toBe(false);
      expect(page.findField(/^message/i)).toBeNull();
      expect(await page.send()).not.toHaveProperty('giftMessage');
    });

    it('sends the message when the checkbox is on', async () => {
      const page = await render();
      await page.click(page.field(/add a gift message/i));
      await page.type(page.field(/^message/i), 'Ho ho ho');
      expect((await page.send())['giftMessage']).toBe('Ho ho ho');
    });

    it('removes the control when the checkbox goes off again', async () => {
      const page = await render();
      await page.click(page.field(/add a gift message/i));
      await page.click(page.field(/add a gift message/i));
      expect(page.findField(/^message/i)).toBeNull();
      expect(await page.send()).not.toHaveProperty('giftMessage');
    });
  });

  describe('Task 7: feed the reindeer', () => {
    const amounts = (page: Page) => [
      ...page.section('carrots').querySelectorAll<HTMLInputElement>('input[type="number"]'),
    ];

    async function addReindeer(page: Page, name: string): Promise<void> {
      await page.type(page.field(/^reindeer name/i), name);
      // A disabled button is also a good way to refuse a name
      await page.click(page.button(/^add reindeer/i));
    }

    it('sends the carrots for each reindeer', async () => {
      const page = await render();
      await addReindeer(page, 'Rudolph');
      await addReindeer(page, 'Dasher');
      expect(amounts(page)).toHaveLength(2);
      expect((await page.send())['carrots']).toEqual({ Rudolph: 1, Dasher: 1 });
    });

    it('ignores an empty name, and keeps the carrots on a duplicate name', async () => {
      const page = await render();
      await addReindeer(page, '');
      expect(amounts(page)).toHaveLength(0);

      await addReindeer(page, 'Rudolph');
      await page.type(amounts(page)[0], '7');
      await addReindeer(page, 'Rudolph');
      expect((await page.send())['carrots']).toEqual({ Rudolph: 7 });
    });

    it('removes a reindeer', async () => {
      const page = await render();
      await addReindeer(page, 'Rudolph');
      await page.click(page.button(/^remove/i, page.section('carrots')));
      expect((await page.send())['carrots']).toEqual({});
    });
  });

  describe('Task 8: clean up', () => {
    it('builds the form with a non-nullable form builder', async () => {
      const group = vi.spyOn(FormBuilder.prototype, 'group');
      const page = await render();
      expect(group).toHaveBeenCalled();

      await page.type(page.field(/^child/i), 'Steve');
      await page.click(page.button(/^reset/i));
      expect(page.field(/^child/i).value).toBe('Kevin De Bruyne');
    });
  });

  describe('Task 9: guard the order', () => {
    async function open(url: string) {
      TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
      const harness = await RouterTestingHarness.create(url);
      await harness.fixture.whenStable();
      const page = new Page(harness.fixture.nativeElement, harness.fixture);
      const ask = vi.spyOn(window, 'confirm').mockReturnValue(false);
      const router = TestBed.inject(Router);
      return { page, ask, router };
    }

    it('does not ask when nothing changed', async () => {
      const { ask, router } = await open('/north-pole/toy-order');
      await router.navigateByUrl('/north-pole');
      expect(ask).not.toHaveBeenCalled();
      expect(router.url).toBe('/north-pole');
    });

    it('asks after you type, and stays when you cancel', async () => {
      const { page, ask, router } = await open('/north-pole/toy-order');
      await page.type(page.field(/^child/i), 'Steve');
      await router.navigateByUrl('/north-pole');
      expect(ask).toHaveBeenCalledTimes(1);
      expect(router.url).toBe('/north-pole/toy-order');
    });

    it('asks after "Add one more"', async () => {
      const { page, ask, router } = await open('/north-pole/toy-order');
      await page.click(page.button(/add one more/i));
      await router.navigateByUrl('/north-pole');
      expect(ask).toHaveBeenCalledTimes(1);
    });

    it('does not ask after the order is sent', async () => {
      const { page, ask, router } = await open('/north-pole/toy-order');
      await page.type(page.field(/^child/i), 'Steve');
      await page.send();
      await router.navigateByUrl('/north-pole');
      expect(ask).not.toHaveBeenCalled();
      expect(router.url).toBe('/north-pole');
    });

    it('still protects the letter', async () => {
      const { page, ask, router } = await open('/north-pole/letter');
      const letter = page.el.querySelector('textarea')!;
      letter.value = 'Dear Santa';
      letter.dispatchEvent(new Event('input'));
      await router.navigateByUrl('/north-pole');
      expect(ask).toHaveBeenCalledTimes(1);
      expect(router.url).toBe('/north-pole/letter');
    });
  });
});
