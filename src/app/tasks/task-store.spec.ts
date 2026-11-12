import { TestBed } from '@angular/core/testing';
import { MOCK_TASKS } from './mock-tasks';
import { STORAGE_KEY } from './task.model';
import { TaskStore } from './task-store';

function stored(): unknown[] {
  return JSON.parse(localStorage.getItem(STORAGE_KEY.tasks) ?? 'null');
}

describe('TaskStore', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
  });
  afterEach(() => vi.restoreAllMocks());

  const createStore = () => TestBed.inject(TaskStore);

  it('starts empty when storage is empty', () => {
    const store = createStore();
    expect(store.tasks()).toEqual([]);
    expect(store.stat()).toEqual({ total: 0, active: 0, done: 0, high: 0 });
  });

  it('drops invalid stored entries and writes the cleaned list back', () => {
    localStorage.setItem(STORAGE_KEY.tasks, JSON.stringify([MOCK_TASKS[0], { id: 'bad' }, null]));

    const store = createStore();

    expect(store.tasks()).toEqual([MOCK_TASKS[0]]);
    expect(stored()).toEqual([MOCK_TASKS[0]]);
  });

  it('survives unparseable storage', () => {
    localStorage.setItem(STORAGE_KEY.tasks, '{not json');
    expect(createStore().tasks()).toEqual([]);
  });

  it('saves every change and updates derived state', () => {
    const store = createStore();

    store.add({ title: 'New', category: 'study', priority: 'high' });
    const [added] = store.tasks();
    expect(stored()).toHaveLength(1);
    expect(store.categoryCounts()).toEqual({ all: 1, work: 0, personal: 0, study: 1 });

    store.toggle(added.id);
    expect(store.stat()).toEqual({ total: 1, active: 0, done: 1, high: 0 });

    store.delete(added.id);
    expect(store.tasks()).toEqual([]);
    expect(stored()).toEqual([]);
  });

  it('loads mock tasks only when the list is empty', () => {
    const store = createStore();

    store.loadMockIfEmpty();
    expect(store.tasks()).toHaveLength(MOCK_TASKS.length);

    store.delete(MOCK_TASKS[0].id);
    store.loadMockIfEmpty();
    expect(store.tasks()).toHaveLength(MOCK_TASKS.length - 1);
  });
});
