import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  async function render() {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('shows the empty state when there are no tasks', async () => {
    const { el } = await render();

    expect(el.querySelector('h1')?.textContent).toContain('Taskboard');
    expect(el.querySelector('.task-count')?.textContent).toContain('0 tasks');
    expect(el.querySelector<HTMLElement>('.empty-state')?.hidden).toBe(false);
  });

  it('adds a task through the form', async () => {
    const { fixture, el } = await render();

    const input = el.querySelector<HTMLInputElement>('#title')!;
    input.value = 'Ship the Angular port';
    input.dispatchEvent(new Event('input'));
    el.querySelector('form')!.dispatchEvent(new SubmitEvent('submit', { cancelable: true }));
    await fixture.whenStable();

    const titles = [...el.querySelectorAll('.task .title')].map((t) => t.textContent?.trim());
    expect(titles).toEqual(['Ship the Angular port']);
    expect(el.querySelector('.task-count')?.textContent).toContain('1 task');
    expect(input.value).toBe('');
  });

  it('toggles and deletes a task', async () => {
    const { fixture, el } = await render();
    el.querySelector<HTMLElement>('.time')!.click(); // loads mock data
    await fixture.whenStable();

    const first = () => el.querySelector<HTMLElement>('.task')!;
    const wasDone = first().classList.contains('done');
    first().querySelector<HTMLButtonElement>('.checkbox')!.click();
    await fixture.whenStable();
    expect(first().classList.contains('done')).toBe(!wasDone);

    const count = el.querySelectorAll('.task').length;
    first().querySelector<HTMLButtonElement>('.btn-delete')!.click();
    await fixture.whenStable();
    expect(el.querySelectorAll('.task')).toHaveLength(count - 1);
  });
});
