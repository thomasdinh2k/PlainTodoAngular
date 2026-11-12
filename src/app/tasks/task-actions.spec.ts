import { Task } from './task.model';
import { addTask, deleteTask, toggleTask } from './task-actions';

const task = (overrides: Partial<Task> = {}): Task => ({
  id: 't1',
  title: 'Write tests',
  category: 'work',
  priority: 'medium',
  isCompleted: false,
  createdAt: 1,
  ...overrides,
});

describe('task actions', () => {
  beforeEach(() => vi.spyOn(console, 'error').mockImplementation(() => undefined));
  afterEach(() => vi.restoreAllMocks());

  describe('addTask', () => {
    it('appends a new, trimmed, not-completed task', () => {
      const before = [task()];
      const after = addTask(before, {
        title: '  Buy milk  ',
        category: 'personal',
        priority: 'low',
      });

      expect(after).toHaveLength(2);
      expect(after[1]).toMatchObject({
        title: 'Buy milk',
        category: 'personal',
        priority: 'low',
        isCompleted: false,
      });
      expect(after[1].id).toBeTruthy();
      expect(before).toHaveLength(1); // input not mutated
    });

    it('throws on a blank title', () => {
      expect(() => addTask([], { title: '   ', category: 'work', priority: 'high' })).toThrow();
    });

    it('throws on an unknown category', () => {
      expect(() =>
        addTask([], { title: 'x', category: 'chores' as never, priority: 'high' }),
      ).toThrow();
    });
  });

  describe('toggleTask', () => {
    it('flips isCompleted on the matching task only', () => {
      const before = [task({ id: 'a' }), task({ id: 'b' })];
      const after = toggleTask(before, 'b');

      expect(after.map((t) => t.isCompleted)).toEqual([false, true]);
      expect(after[0]).toBe(before[0]);
      expect(before[1].isCompleted).toBe(false);
    });

    it('throws when the id does not exist', () => {
      expect(() => toggleTask([task()], 'missing')).toThrow(/missing/);
    });
  });

  describe('deleteTask', () => {
    it('removes the matching task', () => {
      const after = deleteTask([task({ id: 'a' }), task({ id: 'b' })], 'a');
      expect(after.map((t) => t.id)).toEqual(['b']);
    });
  });
});
