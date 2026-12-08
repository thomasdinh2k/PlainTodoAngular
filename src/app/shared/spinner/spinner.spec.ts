import { TestBed } from '@angular/core/testing';
import { Spinner } from './spinner';

describe('Spinner', () => {
  function create(inputs: Record<string, unknown> = {}) {
    const fixture = TestBed.createComponent(Spinner);
    for (const [key, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(key, value);
    }
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('announces itself as a status with the default label', () => {
    const el = create();
    expect(el.getAttribute('role')).toBe('status');
    expect(el.textContent?.trim()).toBe('Loading');
  });

  it('uses a custom label', () => {
    const el = create({ label: 'Validating email' });
    expect(el.textContent?.trim()).toBe('Validating email');
  });

  it('is hidden from screen readers when the label is empty', () => {
    const el = create({ label: '' });
    expect(el.getAttribute('role')).toBeNull();
    expect(el.getAttribute('aria-hidden')).toBe('true');
    expect(el.textContent?.trim()).toBe('');
  });

  it('maps preset sizes and accepts px numbers', () => {
    expect(create({ size: 'sm' }).style.getPropertyValue('--spinner-size')).toBe('16px');
    expect(create({ size: 40 }).style.getPropertyValue('--spinner-size')).toBe('40px');
  });
});
